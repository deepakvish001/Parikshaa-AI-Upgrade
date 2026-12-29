import { readFileSync } from "node:fs";
import express from "express";
import { BILLING_URL } from "./billing.js";

const codes = JSON.parse(readFileSync("codes.json", "utf8"));

// One table for each kind of code, read in both directions.
const theirs = {};
const ours = {};
for (const [kind, table] of Object.entries(codes)) {
  theirs[kind] = new Map(Object.entries(table));
  ours[kind] = new Map(Object.entries(table).map(([word, code]) => [code, word]));
}

class UnknownWord extends Error {}

function toCode(kind, word) {
  if (!theirs[kind].has(word)) throw new UnknownWord(`Unknown ${kind}: ${word}`);
  return theirs[kind].get(word);
}

function toWord(kind, code) {
  if (ours[kind].has(code)) return ours[kind].get(code);
  console.log(`Billing sent an unknown ${kind}: ${code}`);
  return kind === "status" ? "waiting" : "unknown";
}

const toBill = (order) => ({
  TBL: `S${order.screen}${order.seat}`,
  LINES: order.snacks.map((s) => ({ CD: toCode("snack", s.snack), NOS: s.count })),
  PM: toCode("paidBy", order.paidBy),
});

function toOrder(bill) {
  const [, screen, seat] = bill.TBL.match(/^S(\d+)(.+)$/);
  return {
    order: bill.BILL_NO,
    screen: Number(screen),
    seat,
    snacks: bill.LINES.map((l) => ({ snack: toWord("snack", l.CD), count: l.NOS })),
    paidBy: toWord("paidBy", bill.PM),
    status: toWord("status", bill.ST),
    total: Math.round(Number(bill.AMT) * 100),
  };
}

const app = express();
app.use(express.json());

app.post("/orders", async (req, res) => {
  const answer = await fetch(`${BILLING_URL}/bills`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(toBill(req.body)),
  });
  res.status(201).json(toOrder(await answer.json()));
});

app.get("/orders", async (req, res) => {
  const { status } = req.query;
  const filter = status === undefined ? "" : `?ST=${toCode("status", status)}`;
  const answer = await fetch(`${BILLING_URL}/bills${filter}`);
  res.json((await answer.json()).map(toOrder));
});

app.use((err, req, res, next) => {
  if (err instanceof UnknownWord) return res.status(400).json({ error: err.message });
  next(err);
});

app.listen(process.env.PORT, () => console.log("The counters can order"));
