import { Router } from "express";
import { find } from "./orders.js";
import { isSigned } from "./signature.js";

export const payments = Router();

payments.post("/events", (req, res) => {
  if (!isSigned(req.body ?? "", req.get("X-Page-Signature"))) {
    return res.status(401).json({ error: "Not signed by the payment page" });
  }
  const { order: no, amount, by } = JSON.parse(req.body);
  const order = find(no);
  if (!order) return res.status(404).json({ error: "No such order" });
  Object.assign(order, { paid: amount, by });
  res.json({ received: true });
});
