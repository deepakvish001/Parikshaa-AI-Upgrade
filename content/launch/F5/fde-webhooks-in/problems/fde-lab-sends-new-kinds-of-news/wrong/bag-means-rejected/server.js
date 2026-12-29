import express from "express";
import { allBags, clearBag, rejectBag } from "./bags.js";

const app = express();
app.use(express.json());

const unhandled = new Map(); // type → how many came

app.post("/lab/events", (req, res) => {
  const event = req.body ?? {};
  if (typeof event.type !== "string" || event.type === "") {
    return res.status(400).json({ error: "No type" });
  }
  switch (event.type.startsWith("bag.") && event.type !== "bag.cleared" ? "bag.rejected" : event.type) {
    case "bag.cleared":
      clearBag(event.bag);
      return res.json({ handled: true });
    case "bag.rejected":
      rejectBag(event.bag);
      return res.json({ handled: true });
    default:
      unhandled.set(event.type, (unhandled.get(event.type) ?? 0) + 1);
      return res.json({ handled: false });
  }
});

app.get("/lab/unhandled", (req, res) => {
  res.json(Object.fromEntries(unhandled));
});

app.get("/bags", (req, res) => {
  res.json(allBags());
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
