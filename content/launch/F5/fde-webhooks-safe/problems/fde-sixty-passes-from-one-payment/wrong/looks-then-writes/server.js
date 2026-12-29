import express from "express";
import { clock, now } from "./clock.js";
import { readNonces, writeNonces } from "./nonces.js";
import { passes, printPass } from "./passes.js";
import { collector, isSigned } from "./signed.js";

const FIVE_MINUTES = 5 * 60 * 1000;
const app = express();
app.use(clock, collector);

// Looks and writes as one step: each message waits for the one before it.
let last = Promise.resolve();
function isFirstUse(nonce, goodUntil) {
  const mine = Promise.resolve().then(async () => {
    const kept = (await readNonces()).filter((n) => n.goodUntil >= now());
    if (kept.some((n) => n.nonce === nonce)) return false;
    await writeNonces([...kept, { nonce, goodUntil }]);
    return true;
  });
  last = mine.catch(() => {});
  return mine;
}

app.post("/collector/events", express.raw({ type: "*/*" }), async (req, res) => {
  if (!isSigned(req)) return res.status(401).json({ error: "Not accepted" });

  // isSigned takes this message until five minutes after the time that is written in it.
  const goodUntil = Date.parse(req.get("X-Pay-Time")) + FIVE_MINUTES;
  if (!(await isFirstUse(req.get("X-Pay-Nonce"), goodUntil))) return res.status(409).json({ error: "Already used" });

  const { flat } = JSON.parse(req.body);
  res.json({ pass: printPass(flat) });
});

app.get("/office/nonces", async (req, res) => {
  res.json({ kept: (await readNonces()).length });
});

app.get("/office/passes", (req, res) => {
  res.json(passes);
});

app.listen(process.env.PORT, () => console.log("Silver Oak is open"));
