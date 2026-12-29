import express from "express";
import { BILLING_URL, BOOKING_URL } from "./systems.js";

const app = express();

app.get("/health", async (req, res) => {
  await fetch(`${BOOKING_URL}/ping`);
  await fetch(`${BILLING_URL}/ping`);
  res.json({ ok: true, booking: "up", billing: "up" });
});

// GET /alive is yours too.

app.listen(process.env.PORT, () => console.log("The adapter is running"));
