import express from "express";
import { book } from "./booking.js";
import { all, find } from "./orders.js";

const app = express();

app.get("/orders", (req, res) => res.json(all()));

app.post("/orders/:no/book", async (req, res) => {
  const order = find(req.params.no);
  if (!order) return res.status(404).json({ error: "No such order" });
  if (order.state === "booked") return res.json(order);
  const { status, body } = await book(order);
  res.status(status).json(body);
});

app.listen(process.env.PORT, () => console.log("The packing table is open"));
