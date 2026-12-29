import { readFileSync } from "node:fs";
import { createServer } from "node:http";

// The food court company's billing, played by a small server on this machine. day.json is its day so far.
//   GET /day                 {"outlets": [{"outlet": "0417", "bills": 61, "paise": 1284000}, ...]}
//   GET /day?outlet=0417     the same, with this outlet alone; "outlets": [] if it has sold nothing
// It compares outlet numbers as text.
const day = JSON.parse(readFileSync("day.json", "utf8"));

const server = createServer((req, res) => {
  const { pathname, searchParams } = new URL(req.url, "http://billing");
  const send = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  if (pathname !== "/day") return send(404, { error: "no such address" });
  const outlet = searchParams.get("outlet");
  send(200, { outlets: day.filter((row) => outlet === null || row.outlet === outlet) });
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const BILLING_URL = `http://127.0.0.1:${server.address().port}`;
