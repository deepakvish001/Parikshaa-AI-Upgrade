import { createHmac, timingSafeEqual } from "node:crypto";
import express from "express";
import { desk, PAY_URL } from "./pay.js";
import { sendText } from "./texts.js";

const STEPS = [-3, 0, 3]; // days after the due day
const CALL_AFTER = 7;

const rents = new Map(); // "B-12" -> {stall, phone, due, link, url, left, step}
const seenEvents = new Set();

const show = ({ stall, url, left }) => ({ stall, url, left });
const daysAfter = (due, today) => (Date.parse(today) - Date.parse(due)) / 86_400_000;

function isSigned(body, sent = "") {
  const a = Buffer.from(sent);
  const b = Buffer.from(createHmac("sha256", process.env.PAY_SECRET).update(body).digest("hex"));
  return a.length === b.length && timingSafeEqual(a, b);
}

async function remind(today) {
  const news = { sent: [], failed: [], call: [] };
  for (const rent of rents.values()) {
    if (rent.left === 0) continue;
    const days = daysAfter(rent.due, today);
    if (days >= CALL_AFTER) {
      news.call.push(rent.stall);
      continue;
    }
    const step = STEPS.findLastIndex((day) => day <= days); // the latest that has come, or -1
    if (step <= rent.step) continue;
    try {
      const rupees = (rent.paise / 100).toFixed(2);
      await sendText(rent.phone, `Stall ${rent.stall}: Rs ${rupees} left, due ${rent.due}. ${rent.url}`);
      rent.step = step; // only now: a text that did not go is tried again
      news.sent.push(rent.stall);
    } catch {
      news.failed.push(rent.stall);
    }
  }
  return news;
}

const app = express();
app.use(desk);

// Before express.json: the signature is about the bytes as they came.
app.post("/pay-events", express.raw({ type: "*/*" }), (req, res) => {
  if (!isSigned(req.body ?? "", req.get("X-Pay-Signature"))) return res.status(401).json({ error: "Not signed" });
  const { id, link, paise } = JSON.parse(req.body);
  const rent = [...rents.values()].find((r) => r.link === link);
  if (rent && !seenEvents.has(id)) {
    seenEvents.add(id);
    rent.left = Math.max(0, rent.left - paise);
  }
  res.json({ received: true });
});

app.use(express.json());

app.post("/rents", async (req, res) => {
  const { stall, phone, paise, due } = req.body;
  if (rents.has(stall)) return res.json(show(rents.get(stall)));
  const answer = await fetch(`${PAY_URL}/links`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ref: stall, paise }),
  }).catch(() => null);
  if (answer?.status !== 201) return res.status(502).json({ error: "The payment firm gives no link now" });
  const { link, url } = await answer.json();
  rents.set(stall, { stall, phone, due, link, url, paise, left: paise, step: -1 });
  res.status(201).json(show(rents.get(stall)));
});

app.get("/rents/:stall", (req, res) => {
  const rent = rents.get(req.params.stall);
  if (!rent) return res.status(404).json({ error: "No such stall" });
  res.json(show(rent));
});

let lastRun = Promise.resolve(); // runs go one after the other

app.post("/reminders/run", async (req, res) => {
  lastRun = lastRun.then(() => remind(req.body.today));
  res.json(await lastRun);
});

app.listen(process.env.PORT, () => console.log("The fair office is open"));
