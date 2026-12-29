import express from "express";
import { BILLING_URL, now, stage } from "./stage.js";

const FRESH = 60_000;
const USABLE = 30 * 60_000;
const REST = 15_000;

// For each outlet: the last good menu and its time, until when billing is left alone, and the question under way.
const shelf = new Map();

// "found", "no such outlet" or "failed". Only a good answer touches the menu and its time.
async function ask(outlet, kept) {
  try {
    const answer = await fetch(`${BILLING_URL}/menu/${encodeURIComponent(outlet)}`);
    if (answer.status === 404) return "no such outlet";
    if (answer.status !== 200) throw new Error(`Status ${answer.status}`);
    kept.items = await answer.json();
    kept.at = now();
    return "found";
  } catch (err) {
    console.error(`No menu for ${outlet}: ${err.message}`);
    kept.restUntil = now() + REST;
    if (kept.items) kept.at = now();
    return "failed";
  }
}

const app = express();
app.use(stage); // The checks move the clock through this line. Leave it here.

app.get("/outlets/:outlet/menu", async (req, res) => {
  const { outlet } = req.params;
  if (!shelf.has(outlet)) shelf.set(outlet, { items: null, at: -Infinity, restUntil: -Infinity, asking: null });
  const kept = shelf.get(outlet);

  if (now() - kept.at > FRESH && now() > kept.restUntil) {
    // Whoever comes while a question is under way waits for the same answer.
    kept.asking ??= ask(outlet, kept).finally(() => (kept.asking = null));
    if ((await kept.asking) === "no such outlet") return res.status(404).json({ error: "No such outlet" });
  }

  const age = now() - kept.at;
  if (age > USABLE) return res.status(502).json({ error: "No menu just now" });
  res.json({ outlet, items: kept.items, ageSeconds: Math.floor(age / 1000), old: age > FRESH });
});

app.listen(process.env.PORT, () => console.log("The menu boards are lit"));
