import express from "express";
import { addToMendList, readMendList } from "./mend-list.js";
import { BILLING_URL, BOOKING_URL } from "./systems.js";

const post = (url, body) =>
  fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

const app = express();
app.use(express.json());

app.post("/combos", async (req, res) => {
  const { ref, show, seat, meal } = req.body;
  const booked = await post(`${BOOKING_URL}/seats`, { ref, show, seat });
  const { ticket } = await booked.json();
  const billed = await post(`${BILLING_URL}/bills`, { ref, meal });
  const { bill } = await billed.json();
  res.status(201).json({ ref, ticket, bill });
});

app.get("/mend-list", async (req, res) => {
  res.json(await readMendList());
});

app.listen(process.env.PORT, () => console.log("Combos are on sale"));
