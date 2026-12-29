import express from "express";
import { ADVICE } from "./advice.js";
import { clock, now } from "./clock.js";
import { BOARD_URL, CARDS_URL, TANKS_URL } from "./systems.js";

const ASK_MS = Number(process.env.ASK_MS);
const ASK_AGAIN_AFTER = 30_000;
const SILENT_FOR = 5 * 60_000;

async function textOf(url) {
  const answer = await fetch(url, { signal: AbortSignal.timeout(ASK_MS) });
  if (answer.status !== 200) throw new Error(`${url}: ${answer.status}`);
  return answer.text();
}

// Each firm's own way to say "I am well".
const systems = [
  { name: "tanks", isWell: async () => ["pass", "warn"].includes(JSON.parse(await textOf(`${TANKS_URL}/health`)).status) },
  { name: "cards", isWell: async () => (await textOf(`${CARDS_URL}/ping`)).trim() === "OK" },
  { name: "board", isWell: async () => now() - Date.parse(JSON.parse(await textOf(`${BOARD_URL}/state`)).lastSeen) <= SILENT_FOR },
].map((system) => ({ ...system, failures: 0, since: null }));

const works = (system) => system.failures < 2;

async function askAll(at) {
  const results = await Promise.all(systems.map((system) => system.isWell().catch(() => false)));
  systems.forEach((system, i) => {
    const before = works(system);
    system.failures = results[i] ? 0 : system.failures + 1;
    if (works(system) !== before || !works(system)) system.since = new Date(at).toISOString();
  });
}

let askedAt = -Infinity;
let asking; // the promise of the last asking: whoever comes meanwhile waits for the same one

async function whatWeKnow() {
  if (now() - askedAt >= ASK_AGAIN_AFTER) {
    askedAt = now();
    asking = askAll(askedAt);
  }
  await asking;
  return {
    checkedAt: new Date(askedAt).toISOString(),
    systems: systems.map((system) => ({ name: system.name, works: works(system), since: system.since })),
  };
}

const app = express();
app.use(clock);

app.get("/status", async (req, res) => {
  res.json(await whatWeKnow());
});

app.get("/", async (req, res) => {
  const { checkedAt, systems } = await whatWeKnow();
  const broken = systems.filter((system) => !system.works);
  const news = broken.length === 0 ? "<p>Everything works.</p>" : `<ul>${broken.map(({ name }) => `<li>${ADVICE[name]}</li>`).join("")}</ul>`;
  res.send(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Sagar Fuels</title></head>
<body><h1>Sagar Fuels</h1>${news}<p>Checked at ${checkedAt}</p></body>
</html>`);
});

app.listen(process.env.PORT, () => console.log("The status page is open"));
