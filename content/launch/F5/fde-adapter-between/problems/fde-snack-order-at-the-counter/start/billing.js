import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";

// The food court's billing, played by a small server on this machine. bills.json holds its bills of today.
//   GET  /bills        all the bills, oldest first      GET /bills?ST=R   those with this status
//   POST /bills        {"TBL": "S2F12", "LINES": [{"CD": "PC03", "NOS": 2}], "PM": 3}   makes a bill
const bills = JSON.parse(readFileSync("bills.json", "utf8"));
const rupees = { PC01: 140, PC03: 240, CK01: 60, NC02: 180 };

const server = createServer(async (req, res) => {
  console.log(`billing: ${req.method} ${req.url}`);
  const send = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  if (req.method === "GET") {
    const st = new URL(req.url, "http://billing").searchParams.get("ST");
    return send(200, bills.filter((b) => st === null || b.ST === st));
  }
  const { TBL, LINES, PM } = await json(req);
  if (typeof TBL !== "string" || ![1, 2, 3].includes(PM) || !LINES?.every((l) => l.CD in rupees && l.NOS > 0)) {
    return send(400, { ERR: "BAD BILL" });
  }
  const amount = LINES.reduce((sum, l) => sum + rupees[l.CD] * l.NOS, 0);
  const bill = { BILL_NO: 8841 + bills.length, TBL, LINES, PM, ST: "Q", AMT: amount.toFixed(2) };
  bills.push(bill);
  send(201, bill);
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const BILLING_URL = `http://127.0.0.1:${server.address().port}`;
