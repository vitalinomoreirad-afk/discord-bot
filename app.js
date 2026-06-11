const http = require("http");
const https = require("https");

const WEBHOOK_URL = "https://discord.com/api/webhooks/1514462864067268632/4JJVMFqdtIcu6gH4zxw322t0F9jIKZ4GkI3sV_oLipbl-s2PQNeXxRjaFKkfBAqfVi7_";

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") { res.writeHead(200); res.end(); return; }
  if (req.method !== "POST" || req.url !== "/notify") { res.writeHead(404); res.end("Not found"); return; }

  let body = "";
  req.on("data", chunk => body += chunk);
  req.on("end", () => {
    try {
      const { username, game, placeId } = JSON.parse(body);
      const msg = JSON.stringify({
        embeds: [{ title: "Script Executado! Confira se foi algum cliente.", color: 3092790, description: `**Usuário:** ${username}\n**Jogo:**\n${game || "Desconhecido"}\n(PlaceId: ${placeId || "?"})` }]
      });
      const url = new URL(WEBHOOK_URL);
      const options = { hostname: url.hostname, path: url.pathname, method: "POST", headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(msg) } };
      const r = https.request(options);
      r.write(msg); r.end();
      res.writeHead(200); res.end("ok");
    } catch(e) { res.writeHead(500); res.end("erro"); }
  });
});

server.listen(process.env.PORT || 3000, () => console.log("Servidor rodando!"));
