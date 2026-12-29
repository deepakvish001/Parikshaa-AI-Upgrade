import express from "express";
import { BILLING_URL } from "./billing.js";

const app = express();

app.post("/vouchers/:code/redeem", async (req, res) => {
  const answer = await fetch(`${BILLING_URL}/redeem`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ V: req.params.code }),
  });
  res.status(answer.status).json(await answer.json());
});

app.listen(process.env.PORT, () => console.log("Vouchers can be redeemed"));
