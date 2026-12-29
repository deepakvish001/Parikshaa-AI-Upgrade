import express from "express";
import { BILLING_URL } from "./billing.js";

const app = express();
app.use(express.json());

app.post("/orders", async (req, res) => {
  const { ref, item } = req.body;
  const answer = await fetch(`${BILLING_URL}/bills`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ref, item }),
  });
  const { bill } = await answer.json();
  res.status(201).json({ ref, state: "billed", bill });
});

// GET /orders/:ref is yours too.

app.listen(process.env.PORT, () => console.log("The counters can order"));
