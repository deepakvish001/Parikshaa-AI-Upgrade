import express from "express";

const app = express();
app.use(express.json());

const bags = new Map(); // bag → Map of seq → changes

const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

app.post("/lab/events", (req, res) => {
  const { bag, seq, changes } = req.body ?? {};
  const good = typeof bag === "string" && bag !== "" && Number.isInteger(seq) && seq >= 1 && seq <= 999 && isObject(changes);
  if (!good) return res.status(400).json({ error: "An event needs bag, seq and changes" });
  if (!bags.has(bag)) bags.set(bag, new Map());
  const events = bags.get(bag);
  if (!events.has(seq)) events.set(seq, changes);
  res.json({ received: true });
});

app.get("/bags/:bag", (req, res) => {
  const { bag } = req.params;
  const events = bags.get(bag);
  if (events === undefined) return res.status(404).json({ error: "No such bag" });

  // Read the story of the bag again from its beginning, in the lab's order.
  const seqs = [...events.keys()].sort((a, b) => a - b);
  const fields = {};
  for (const seq of seqs) {
    for (const [name, value] of Object.entries(events.get(seq))) fields[name] = value ?? fields[name] ?? null;
  }
  const last = seqs.at(-1);
  const missing = [];
  for (let seq = 1; seq < last; seq++) if (!events.has(seq)) missing.push(seq);
  res.json({ bag, seq: last, missing, fields });
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
