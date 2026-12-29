import { readFileSync } from "node:fs";
import express from "express";
import { COURIER_URL } from "./courier.js";
import { SHOP_URL } from "./shop.js";

const codes = JSON.parse(readFileSync("codes.json", "utf8")); // {"PKD": "on the way", ...}
const orders = new Map(); // "GP-204" -> what we know of this order

const app = express();
app.use(express.json());

app.post("/orders", async (req, res) => {
  const { order, name, phone, pincode, jars, cash } = req.body;
  // Yours: book a parcel, once.
  res.json({ order, state: "waiting", awb: null });
});

// GET /orders/:order, POST /courier-news and POST /sync are yours too.

app.listen(process.env.PORT, () => console.log("Between the shop and the courier"));
