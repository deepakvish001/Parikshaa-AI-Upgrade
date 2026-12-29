import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";
import express from "express";

// The warehouse, played by a small server on this machine.
//   POST /orders  {"gift": "Brass lamp", "to": "Kochi"}   201 {"order": "W-1"}
//   The same Idempotency-Key again gets the first answer again, and nothing new is packed.
// line.json says for a town what its next calls meet; after that all is well:
//   "lost"  the order is written down, but the line breaks before the answer
//   "busy"  503, nothing is written down
const line = JSON.parse(readFileSync("line.json", "utf8"));
const orders = [];
const answers = new Map();

const server = createServer(async (req, res) => {
  const { gift, to } = await json(req);
  const key = req.headers["idempotency-key"];
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  };
  if (!key) return send(400, { error: "Idempotency-Key is missing" });
  const now = line[to]?.shift();
  if (now === "busy") return send(503, { error: "Busy" });
  if (!answers.has(key)) {
    const order = `W-${orders.length + 1}`;
    orders.push({ order, gift, to });
    answers.set(key, { order });
  }
  if (now === "lost") return req.socket.destroy();
  send(201, answers.get(key));
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const WAREHOUSE_URL = `http://127.0.0.1:${server.address().port}`;

// For looking: everything the warehouse is going to pack.
export const desk = express.Router();
desk.get("/warehouse/orders", (req, res) => res.json(orders));
