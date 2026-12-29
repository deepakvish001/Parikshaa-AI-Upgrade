import { createHmac } from "node:crypto";
import express from "express";

// For trying out: plays the payment page. It signs a text, sends it to our
// /payments/events exactly as it stands, and shows how our shop answered.
export const page = express.Router();

page.post("/page/send", express.json(), async (req, res) => {
  const { text, secret = process.env.PAGE_SECRET } = req.body;
  const answer = await fetch(`http://127.0.0.1:${process.env.PORT}/payments/events`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-page-signature": createHmac("sha256", secret).update(text).digest("hex"),
    },
    body: text,
  });
  res.json({ status: answer.status, answer: await answer.text() });
});
