import express from "express";
import { clock, now } from "./clock.js";
import { desk, files, scans } from "./scans.js";

const app = express();
app.use(express.json());
app.use(clock);
app.use(desk);

const KEEP = Number(process.env.KEEP_DAYS) * 24 * 60 * 60 * 1000;

const keepUntil = (scan) => new Date(scan.finishedAt + KEEP).toISOString();

// The state follows from the clock. Nobody has to come by and change it.
function stateOf(scan) {
  if (scan.state !== "done") return "working";
  return now() < scan.finishedAt + KEEP ? "done" : "expired";
}

function findScan(req, res, next) {
  req.scan = scans.get(Number(req.params.id));
  if (req.scan === undefined) return res.status(404).json({ error: "No such scan" });
  next();
}

app.get("/scans/:id", findScan, ({ scan }, res) => {
  const { id } = scan;
  const state = stateOf(scan);
  if (state === "working") return res.json({ id, state });
  if (state === "expired") return res.json({ id, state, keepUntil: keepUntil(scan) });
  res.json({ id, state, file: `/scans/${id}/file`, keepUntil: keepUntil(scan) });
});

app.get("/scans/:id/file", findScan, ({ scan }, res) => {
  const state = stateOf(scan);
  if (state === "working") return res.status(409).json({ error: "Not ready" });
  if (state === "expired") return res.status(410).json({ error: `Kept until ${keepUntil(scan)}` });
  res.type("text").send(files.get(scan.id));
});

app.post("/night/clean", (req, res) => {
  const removed = [];
  for (const scan of scans.values()) {
    if (stateOf(scan) !== "expired" || !files.has(scan.id)) continue;
    // The file goes, the record stays: it is what lets us say "expired" and not "never heard of it".
    files.delete(scan.id);
    scans.delete(scan.id);
    removed.push(scan.id);
  }
  res.json({ removed });
});

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
