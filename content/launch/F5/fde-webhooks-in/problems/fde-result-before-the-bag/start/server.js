import express from "express";
import { addBag, addResult, findBag } from "./store.js";

const app = express();
app.use(express.json());

// The lab sends a result.
app.post("/lab/results", async (req, res) => {
  const { bag, test, value } = req.body;
  if ((await findBag(bag)) === null) return res.status(404).json({ error: "No such bag" });
  await addResult(bag, { test, value });
  res.json({ waiting: false });
});

// The camp's sheet tells us of a bag.
app.post("/bags", async (req, res) => {
  const { bag, camp } = req.body;
  await addBag(bag, camp);
  res.status(201).json(await findBag(bag));
});

app.get("/waiting", (req, res) => {
  res.json([]);
});

app.get("/bags/:bag", async (req, res) => {
  const found = await findBag(req.params.bag);
  if (found === null) return res.status(404).json({ error: "No such bag" });
  res.json(found);
});

app.listen(process.env.PORT, () => console.log("Ready for the lab and the camps"));
