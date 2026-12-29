import express from "express";
import { allOrders, begin, paid, withdraw } from "./checkout.js";

const app = express();
app.use(express.json());

app.post("/checkout", (req, res) => {
  const { gift, to, price } = req.body;
  if (!gift || !to || !Number.isInteger(price)) return res.status(400).json({ error: "Gift, to and price, please" });
  res.status(201).json(begin({ gift, to, price }));
});

app.post("/payments/events", (req, res) => {
  if (!paid(req.body.session)) return res.status(404).json({ error: "No such payment" });
  res.json({ received: true });
});

app.get("/orders", (req, res) => res.json(allOrders()));

app.delete("/orders/:no", (req, res) => {
  if (!withdraw(Number(req.params.no))) return res.status(404).json({ error: "No such order" });
  res.status(204).end();
});

app.listen(process.env.PORT, () => console.log("The gift shop is open"));
