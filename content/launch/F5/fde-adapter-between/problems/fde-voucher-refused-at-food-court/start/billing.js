import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";

// The food court's billing, played by a small server on this machine.
// vouchers.json says what it answers for each voucher: its JSON ("says"), or how it fails ("does").
//   POST /redeem   {"V": "TK-5001"}
const vouchers = JSON.parse(readFileSync("vouchers.json", "utf8"));

const server = createServer(async (req, res) => {
  const { V } = await json(req);
  const { says, does } = vouchers[V] ?? { says: { RC: "21", MSG: `VCHR ${V} NOT IN TAB_VCHR` } };
  const send = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(body);
  if (does === "breaks the line") return req.socket.destroy();
  if (does === "shows a notice") return send(200, "<h1>Billing v6 will be back at 21:00</h1>");
  if (does === "falls over") return send(500, '{"RC": "00", "AMT": 0}');
  send(200, JSON.stringify(says));
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const BILLING_URL = `http://127.0.0.1:${server.address().port}`;
