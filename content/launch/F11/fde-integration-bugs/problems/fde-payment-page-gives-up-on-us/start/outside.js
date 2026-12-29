import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";
import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// The courier, played by a small server on this machine.
//   POST /parcels  {"order": "G-71", "town": "Kochi"}   201 {"parcel": "P-1"} after 300 ms
// Every call books a parcel, also for an order that has one. BUSY names an order and says
// how many of its first calls get 503, such as "G-72:2".
const BOOK = "courier-kept.json";
const book = existsSync(BOOK) ? JSON.parse(readFileSync(BOOK, "utf8")) : { parcels: [], refused: 0 };
const keep = () => writeFileSync(BOOK, JSON.stringify(book));
const [busyOrder, busyCalls] = (process.env.BUSY ?? "none:0").split(":");
let working = 0;
let lastWork = 0;

const server = createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  };
  if (req.method === "GET") return send(200, {});
  const { order } = await json(req);
  if (order === busyOrder && book.refused < Number(busyCalls)) {
    book.refused += 1;
    keep();
    lastWork = Date.now();
    return send(503, { error: "All lines are busy" });
  }
  working += 1;
  await wait(300);
  const parcel = `P-${book.parcels.length + 1}`;
  book.parcels.push({ parcel, order });
  keep();
  working -= 1;
  lastWork = Date.now();
  send(201, { parcel });
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const COURIER_URL = `http://127.0.0.1:${server.address().port}`;
await fetch(COURIER_URL).then((answer) => answer.text());

export const desk = express.Router();

// The payment page. A buyer has paid: it tells us, and gives us 250 ms to answer with 200.
// If we do not, it tells us again, three times in all; then it gives up.
desk.post("/page/pay", async (req, res) => {
  const { order } = req.body;
  for (let tries = 1; tries <= 3; tries += 1) {
    try {
      const answer = await fetch(`http://127.0.0.1:${process.env.PORT}/payments/events`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ type: "paid", order }),
        signal: AbortSignal.timeout(250),
      });
      if (answer.status === 200) return res.json({ delivered: true, tries });
    } catch {
      // No answer in time.
    }
  }
  res.json({ delivered: false, tries: 3 });
});

// For looking: the parcels in the courier's book, as soon as the courier has nothing to do.
desk.get("/courier/parcels", async (req, res) => {
  const asked = Date.now();
  while (working > 0 || Date.now() - Math.max(lastWork, asked) < 120) await wait(20);
  res.json(book.parcels);
});
