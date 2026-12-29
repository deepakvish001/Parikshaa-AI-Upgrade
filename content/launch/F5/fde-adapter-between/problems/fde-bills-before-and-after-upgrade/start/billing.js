import { readFileSync } from "node:fs";
import { createServer } from "node:http";

// The food court's billing of every cinema, played by one small server on this machine.
//   GET /IND-1/bills   whatever the billing of IND-1 answers today: see answers.json
const answers = JSON.parse(readFileSync("answers.json", "utf8"));

const server = createServer((req, res) => {
  const cinema = req.url.split("/")[1];
  const send = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  if (!(cinema in answers)) return send(404, { error: "no such address" });
  send(200, answers[cinema]);
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const BILLING_URL = `http://127.0.0.1:${server.address().port}`;
