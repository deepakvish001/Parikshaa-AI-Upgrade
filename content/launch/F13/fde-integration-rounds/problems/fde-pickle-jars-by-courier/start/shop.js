import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// The web shop, played by a small server on this machine: POST /states with {order, state}.
// "shopRefuses" in today.json: so many calls get a 503 first.
let { shopRefuses } = JSON.parse(readFileSync("today.json", "utf8"));

const shop = express();
shop.post("/states", express.json(), async (req, res) => {
  await wait(25);
  if (shopRefuses > 0) {
    shopRefuses -= 1;
    return res.status(503).json({ error: "the shop is being mended" });
  }
  console.log(`shop: ${req.body.order} is ${req.body.state}`);
  res.json({ ok: true });
});

export const SHOP_URL = await new Promise((ready) => {
  const server = shop.listen(0, "127.0.0.1", () => ready(`http://127.0.0.1:${server.address().port}`));
  server.unref();
});
