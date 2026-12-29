import express from "express";
import { BILLING_URL, BOOKING_URL } from "./systems.js";

const PING_MS = Number(process.env.PING_MS);

// One word for one system. It never throws, so one bad side cannot hide the other.
async function stateOf(url) {
  try {
    const answer = await fetch(`${url}/ping`, { signal: AbortSignal.timeout(PING_MS) });
    const body = await answer.json();
    return answer.status === 200 && body?.ready === true ? "up" : "down";
  } catch (err) {
    return err.name === "TimeoutError" ? "late" : "down";
  }
}

const app = express();

app.get("/health", async (req, res) => {
  const [booking, billing] = await Promise.all([stateOf(BOOKING_URL), stateOf(BILLING_URL)]);
  const ok = booking === "up" && billing === "up";
  res.status(ok ? 200 : 503).json({ ok, booking, billing });
});

// Only about this process: a restart of ours mends nothing on the other two sides.
app.get("/alive", async (req, res) => {
  const alive = (await stateOf(BOOKING_URL)) === "up" && (await stateOf(BILLING_URL)) === "up";
  res.status(alive ? 200 : 503).json({ alive });
});

app.listen(process.env.PORT, () => console.log("The adapter is running"));
