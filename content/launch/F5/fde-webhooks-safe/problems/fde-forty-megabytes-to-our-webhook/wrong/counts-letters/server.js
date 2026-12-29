import express from "express";
import { allFlats, keep, payments, setFlats } from "./office.js";

const app = express();

// Each address has a reader of its own, which stops at its own limit.
app.post("/collector/events", express.json({ type: () => true, limit: 2048 }), (req, res) => {
  if (req.body === undefined) return res.status(400).json({ error: "Not JSON" });
  keep(req.body);
  res.json({ received: true });
});

app.post("/office/flats", express.text({ type: () => true, limit: "50mb" }), (req, res) => {
  if ((req.body ?? "").length > 20000) return res.status(413).json({ error: "Too big", limit: 20000 });
  res.json({ flats: setFlats(req.body ?? "") });
});

app.get("/office", (req, res) => {
  res.json({ payments, flats: allFlats().length });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") return res.status(413).json({ error: "Too big", limit: err.limit });
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Not JSON" });
  next(err);
});

app.listen(process.env.PORT, () => console.log("Green Park is open"));
