import express from "express";
import { find, change } from "./orders.js";
import { desk } from "./outside.js";
import { catchUp, sendParcel } from "./parcels.js";

const app = express();
app.use(express.json());
app.use(desk);

app.post("/payments/events", (req, res) => {
  const order = find(req.body.order);
  if (!order) return res.status(404).json({ error: "No such order" });
  change(order.no, { paid: true });
  res.json({ received: true });
  sendParcel(order.no);
});

app.get("/orders/:no", (req, res) => {
  const order = find(req.params.no);
  if (!order) return res.status(404).json({ error: "No such order" });
  res.json(order);
});

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}: ${error.message}`);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Ready for the payment page"));
catchUp();
