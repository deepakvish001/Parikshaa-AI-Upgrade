import express from "express";
import { BILLING_URL, BOOKING_URL } from "./systems.js";

const SIDE_MS = Number(process.env.SIDE_MS);

// Three things a system can tell us: these rows, "never seen", or nothing we can use.
async function ask(url) {
  try {
    const answer = await fetch(url, { signal: AbortSignal.timeout(SIDE_MS) });
    if (answer.status === 404) return { state: "never seen", rows: [] };
    if (answer.status !== 200) return { state: "failed", rows: [] };
    return { state: "known", rows: await answer.json() };
  } catch {
    return { state: "failed", rows: [] };
  }
}

const app = express();

app.get("/visitors/:mobile/bought", async (req, res) => {
  const { mobile } = req.params;
  const part = encodeURIComponent(mobile);
  const [tickets, food] = await Promise.all([ask(`${BOOKING_URL}/tickets/${part}`), ask(`${BILLING_URL}/bills/${part}`)]);

  const sides = Object.entries({ tickets, food });
  const missing = sides.filter(([, side]) => side.state === "failed").map(([name]) => name);
  if (sides.every(([, side]) => side.state !== "known")) {
    if (missing.length === 0) return res.status(404).json({ error: "Nobody bought with this number" });
    return res.status(502).json({ error: "We cannot say just now", missing });
  }

  const bought = [
    ...tickets.rows.map((t) => ({ at: t.at, kind: "ticket", what: t.show, paise: t.paise })),
    ...food.rows.map((b) => ({ at: b.at, kind: "food", what: b.tray, paise: b.paise })),
  ].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  const total = missing.length === 0 ? bought.reduce((sum, row) => sum + row.paise, 0) : null;
  res.json({ mobile, bought, total, missing });
});

app.listen(process.env.PORT, () => console.log("The complaints desk is open"));
