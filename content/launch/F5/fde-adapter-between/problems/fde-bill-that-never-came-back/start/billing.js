import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";
import { setTimeout as wait } from "node:timers/promises";

// The food court's billing, played by a small server on this machine.
//   POST /bills   {"ref": "C7-118", "item": "MC04"}   makes a new bill each time: 201 {"bill": 8801}
//   GET  /bills?ref=C7-118                            200 with the bills of this ref: [{"bill": 8801}]
// interval.json says for a ref how it behaves tonight; without a word there, all is well.
const interval = JSON.parse(readFileSync("interval.json", "utf8"));
const bills = [];

const server = createServer(async (req, res) => {
  const asked = new URL(req.url, "http://billing").searchParams.get("ref");
  const { ref } = req.method === "POST" ? await json(req) : { ref: asked };
  const now = interval[ref]?.[req.method];
  const send = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));

  if (now === "falls over") return send(500, { error: "no memory" });
  if (now === "is out of it") return send(409, { error: "item finished" });
  if (req.method === "POST") {
    bills.push({ ref, bill: 8801 + bills.length });
    console.log(`billing: a new bill for ${ref}`);
  }
  if (now === "breaks the line") return req.socket.destroy();
  if (now === "answers late") await wait(500);
  const found = bills.filter((b) => b.ref === ref).map(({ bill }) => ({ bill }));
  if (now === "stops in the middle") {
    res.writeHead(201, { "content-type": "application/json" }).write('{"bill": ');
    await wait(500);
    return res.end("8801}");
  }
  send(req.method === "POST" ? 201 : 200, req.method === "POST" ? found.at(-1) : found);
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const BILLING_URL = `http://127.0.0.1:${server.address().port}`;

// The very first call of a program takes longer than the others. It is made here.
await fetch(`${BILLING_URL}/bills?ref=none`).then((answer) => answer.text());
