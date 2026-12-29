import { createServer } from "node:http";
import { json } from "node:stream/consumers";
import express from "express";

// The courier, played by a small server on this machine. It knows us by X-Api-Key.
//   POST /parcels  {"to": "…", "pin": "…"}   201 with the parcel, 400 without a pin
//   GET  /bill                               200 with the number of parcels for each branch
// X-Branch says who pays. If a parcel comes without it, the head office in Surat pays.
// The same Idempotency-Key again gets the first parcel again.
const A_DAY = 100;
const parcels = [];
const byKey = new Map();
let lastCall = {};

const server = createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json", "x-parcels-left": A_DAY - parcels.length });
    res.end(JSON.stringify(body));
  };
  lastCall = req.headers;
  if (req.headers["x-api-key"] !== process.env.COURIER_KEY) return send(401, { error: "Who is calling?" });

  if (req.method === "GET") {
    const bill = { surat: 0, jaipur: 0, kochi: 0 };
    for (const { branch } of parcels) bill[branch] = (bill[branch] ?? 0) + 1;
    return send(200, bill);
  }

  const { to, pin } = await json(req);
  if (!pin) return send(400, { error: "A parcel needs a pin code" });
  const key = req.headers["idempotency-key"];
  if (key && byKey.has(key)) return send(201, byKey.get(key));
  const parcel = {
    parcel: `SP-${parcels.length + 1}`,
    branch: req.headers["x-branch"] ?? "surat",
    fragile: req.headers["x-fragile"] === "yes",
    to,
    pin,
  };
  parcels.push(parcel);
  if (key) byKey.set(key, parcel);
  send(201, parcel);
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const COURIER_URL = `http://127.0.0.1:${server.address().port}`;

// For trying out: the headers of the last call, as the courier's desk received them.
export const desk = express.Router();
desk.get("/courier/last-call", (req, res) => res.json(lastCall));
