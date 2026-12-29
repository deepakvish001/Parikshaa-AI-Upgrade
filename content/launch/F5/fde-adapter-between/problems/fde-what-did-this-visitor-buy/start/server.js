import express from "express";
import { BILLING_URL, BOOKING_URL } from "./systems.js";

const app = express();

app.get("/visitors/:mobile/bought", async (req, res) => {
  const { mobile } = req.params;
  const [tickets, food] = await Promise.all([
    fetch(`${BOOKING_URL}/tickets/${mobile}`).then((answer) => answer.json()),
    fetch(`${BILLING_URL}/bills/${mobile}`).then((answer) => answer.json()),
  ]);
  res.json({ mobile, bought: [...tickets, ...food] });
});

app.listen(process.env.PORT, () => console.log("The complaints desk is open"));
