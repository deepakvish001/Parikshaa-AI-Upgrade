import { createHmac, timingSafeEqual } from "node:crypto";
import express from "express";
import { desk, PAY_URL } from "./pay.js";
import { sendText } from "./texts.js";

const rents = new Map(); // "B-12" -> what we know of this stall

const app = express();
app.use(desk);

app.get("/rents/:stall", (req, res) => {
  res.status(404).json({ error: "No such stall" });
});

// The other routes are yours.

app.listen(process.env.PORT, () => console.log("The fair office is open"));
