import express from "express";
import { note } from "./gifts.js";
import { desk } from "./printer.js";
import { read } from "./store.js";

const app = express();
app.use(express.json());
app.use(desk);

const ask = (field) => async (req, res) => {
  const known = await note(req.body.gift, field, req.body.by);
  if (!known) return res.status(404).json({ error: "No such gift" });
  res.json({ received: true });
};

app.post("/payments/events", ask("paidBy"));
app.post("/table/events", ask("packedBy"));

app.get("/gifts/:no", async (req, res) => {
  const gift = await read(Number(req.params.no));
  if (!gift) return res.status(404).json({ error: "No such gift" });
  res.json(gift);
});

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}: ${error.message}`);
  res.status(503).json({ error: "Send it again later" });
});

app.listen(process.env.PORT, () => console.log("Ready for events"));
