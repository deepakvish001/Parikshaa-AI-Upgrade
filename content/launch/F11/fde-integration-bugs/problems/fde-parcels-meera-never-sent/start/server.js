import { readFileSync } from "node:fs";
import express from "express";
import { askCourier } from "./courier-client.js";
import { desk } from "./courier.js";

const shops = new Map(JSON.parse(readFileSync("shops.json", "utf8")).map((shop) => [shop.id, shop]));
const app = express();
app.use(express.json());
app.use(desk);

app.param("shop", (req, res, next, id) => {
  req.shop = shops.get(id);
  if (!req.shop) return res.status(404).json({ error: "No such shop" });
  next();
});

app.post("/shops/:shop/parcels", async (req, res) => {
  const { status, body } = await askCourier(req.shop, "POST", { to: req.body.to });
  res.status(status).json(body);
});

app.get("/shops/:shop/parcels", async (req, res) => {
  const { status, body } = await askCourier(req.shop, "GET");
  res.status(status).json(body);
});

app.listen(process.env.PORT, () => console.log("Open for all shops"));
