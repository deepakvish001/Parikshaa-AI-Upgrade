import express from "express";
import { load, save } from "./memory.js";
import { desk, showroom, workshop } from "./systems.js";

const app = express();
app.use(desk);
app.use(express.json());

app.post("/sync", async (req, res) => {
  const { pairs } = load();
  const [inShowroom, inWorkshop] = await Promise.all([showroom.list(), workshop.list()]);
  // Yours: compare, write, remember.
  res.json({ added: 0, changed: 0, conflicts: 0, failed: 0 });
});

app.get("/conflicts", (req, res) => {
  res.json(load().conflicts);
});

// POST /conflicts/:id is yours too.

app.listen(process.env.PORT, () => console.log("Between the two counters"));
