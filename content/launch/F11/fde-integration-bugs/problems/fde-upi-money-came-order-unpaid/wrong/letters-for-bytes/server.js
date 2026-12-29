import express from "express";
import { add, find } from "./orders.js";
import { page } from "./payment-page.js";
import { payments } from "./payments.js";

const app = express();
app.use(express.json({ verify: (req, res, bytes) => { req.bytes = bytes.toString("latin1"); } }));
app.use(page);
app.use("/payments", payments);

app.post("/orders", (req, res) => {
  const { gift, price } = req.body;
  if (!gift || !Number.isInteger(price)) return res.status(400).json({ error: "Which gift, and at what price?" });
  res.status(201).json(add({ gift, price }));
});

app.get("/orders/:no", (req, res) => {
  const order = find(Number(req.params.no));
  if (!order) return res.status(404).json({ error: "No such order" });
  res.json(order);
});

app.listen(process.env.PORT, () => console.log("The gift shop is open"));
