import { readFileSync } from "node:fs";
import express from "express";
import { COURIER_URL } from "./courier.js";
import { SHOP_URL } from "./shop.js";

const codes = JSON.parse(readFileSync("codes.json", "utf8")); // {"PKD": "on the way", ...}
const orders = new Map(); // "GP-204" -> {order, parcel, state, awb, told, newsAt, unsure, turn}

const GLASS = 150;
const kgOf = (jars) => Math.ceil(jars.reduce((sum, jar) => sum + jar.count * (jar.grams + GLASS), 0) / 500) / 2;
const show = ({ order, state, awb }) => ({ order, state, awb });

// {status, body}; status 0 when the line broke. It never throws.
async function call(url, body) {
  try {
    const options = body && { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
    const answer = await fetch(url, options);
    return { status: answer.status, body: await answer.json() };
  } catch {
    return { status: 0 };
  }
}

// All slow work on one order goes one after the other.
const inTurn = (o, work) => (o.turn = o.turn.then(() => work(o)));

function settle(o, state, awb = null) {
  o.state = state;
  o.awb = awb;
}

const search = (o) => call(`${COURIER_URL}/parcels?ref=${encodeURIComponent(o.order)}`);

// Books the parcel of an order that has none yet. Unsure means: a booking was tried, and nobody knows how it ended.
async function place(o) {
  if (o.state !== "new" && o.state !== "waiting") return;
  if (o.unsure) {
    const found = await search(o);
    if (found.status === 200) return settle(o, "booked", found.body.awb);
    if (found.status !== 404) return; // not known is not a no
  }
  const made = await call(`${COURIER_URL}/parcels`, o.parcel);
  if (made.status === 201) return settle(o, "booked", made.body.awb);
  if (made.status === 422) return settle(o, "refused");
  o.unsure = true;
  const found = await search(o);
  if (found.status === 200) return settle(o, "booked", found.body.awb);
  settle(o, "waiting");
}

// Makes the state that the shop knows equal to the state that is.
async function tell(o) {
  if (o.told === o.state) return;
  const { order, state } = o;
  const answer = await call(`${SHOP_URL}/states`, { order, state });
  if (answer.status === 200) o.told = state;
}

const app = express();
app.use(express.json());

app.post("/orders", async (req, res) => {
  const { order, name, phone, pincode, jars, cash } = req.body;
  if (!orders.has(order)) {
    const parcel = { ref: order, name, phone, pincode, kg: kgOf(jars), collect: Math.round(Number(cash) * 100) };
    orders.set(order, { order, parcel, state: "new", awb: null, told: null, newsAt: -Infinity, unsure: false, turn: Promise.resolve() });
  }
  const o = orders.get(order);
  await inTurn(o, async () => {
    if (o.state === "new") await place(o);
  });
  o.told = o.state; // this answer tells it
  res.json(show(o));
});

app.get("/orders/:order", (req, res) => {
  const o = orders.get(req.params.order);
  if (!o) return res.status(404).json({ error: "No such order" });
  res.json(show(o));
});

app.post("/courier-news", async (req, res) => {
  const { awb, code, at } = req.body;
  const o = [...orders.values()].find((one) => one.awb !== null && one.awb === awb);
  if (!o) return res.status(404).json({ error: "No such parcel" });
  const time = Date.parse(at); // as a moment: the texts may be in different time zones
  if (Object.hasOwn(codes, code) && time > o.newsAt) {
    o.newsAt = time;
    o.state = codes[code];
    await inTurn(o, tell);
  }
  res.json({ received: true });
});

app.post("/sync", async (req, res) => {
  const all = [...orders.values()];
  await Promise.all(all.map((o) => inTurn(o, async () => {
    if (o.state === "waiting") await place(o);
    if (o.state !== "waiting") await tell(o);
  })));
  const names = (list) => list.map((o) => o.order);
  res.json({ waiting: names(all.filter((o) => o.state === "waiting")), untold: names(all.filter((o) => o.told !== o.state)) });
});

app.listen(process.env.PORT, () => console.log("Between the shop and the courier"));
