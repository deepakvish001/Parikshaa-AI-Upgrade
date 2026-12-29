import express from "express";
import { addBag, addResult, findBag } from "./store.js";

const app = express();
app.use(express.json());

const seen = new Set(); // ids of all results we have taken
const waiting = new Map(); // bag → its results, in the order they came

// One piece of work at a time: each waits for the one before it.
let last = Promise.resolve();
function oneAtATime(work) {
  const mine = last.then(work);
  last = mine.catch(() => {});
  return mine;
}

// The lab sends a result.
app.post("/lab/results", async (req, res) => {
  const { id, bag, test, value } = req.body;
  const isWaiting = await oneAtATime(async () => {
    if (seen.has(id)) return waiting.has(bag);
    if ((await findBag(bag)) !== null) {
      await addResult(bag, { test, value });
      seen.add(id);
    } else {
      waiting.set(bag, [...(waiting.get(bag) ?? []), { test, value }]);
    }
    return waiting.has(bag);
  });
  res.status(isWaiting ? 202 : 200).json({ waiting: isWaiting });
});

// The camp's sheet tells us of a bag.
app.post("/bags", async (req, res) => {
  const { bag, camp } = req.body;
  const [status, record] = await oneAtATime(async () => {
    if (!(await addBag(bag, camp))) return [200, await findBag(bag)];
    for (const result of waiting.get(bag) ?? []) await addResult(bag, result);
    waiting.delete(bag);
    return [201, await findBag(bag)];
  });
  res.status(status).json(record);
});

app.get("/waiting", (req, res) => {
  res.json([...waiting].map(([bag, results]) => ({ bag, results: results.length })));
});

app.get("/bags/:bag", async (req, res) => {
  const found = await findBag(req.params.bag);
  if (found === null) return res.status(404).json({ error: "No such bag" });
  res.json(found);
});

app.listen(process.env.PORT, () => console.log("Ready for the lab and the camps"));
