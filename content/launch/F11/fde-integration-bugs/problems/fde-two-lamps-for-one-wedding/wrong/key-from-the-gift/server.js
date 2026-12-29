import express from "express";
import { orderFromWarehouse } from "./warehouse-client.js";
import { desk } from "./warehouse.js";

const app = express();
app.use(express.json());
app.use(desk);

app.post("/carts/:cart/orders", async (req, res) => {
  const { cart } = req.params;
  const { gifts } = req.body;
  if (!Array.isArray(gifts) || gifts.length === 0) return res.status(400).json({ error: "The cart is empty" });
  const orders = [];
  for (const { gift, to } of gifts) {
    orders.push(await orderFromWarehouse({ gift, to }, encodeURIComponent(`${cart}/${gift}/${to}`)));
  }
  res.status(201).json({ cart, orders });
});

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}: ${error.message}`);
  res.status(502).json({ error: "The warehouse does not answer" });
});

app.listen(process.env.PORT, () => console.log("The shop is open"));
