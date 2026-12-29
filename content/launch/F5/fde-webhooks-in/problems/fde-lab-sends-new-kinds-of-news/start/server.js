import express from "express";
import { allBags, clearBag, rejectBag } from "./bags.js";

const app = express();
app.use(express.json());

app.post("/lab/events", (req, res) => {
  const event = req.body;
  if (event.type === "bag.cleared") {
    clearBag(event.bag);
    return res.json({ handled: true });
  }
  res.status(400).json({ error: "Unknown type" });
});

app.get("/lab/unhandled", (req, res) => {
  res.json({});
});

app.get("/bags", (req, res) => {
  res.json(allBags());
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
