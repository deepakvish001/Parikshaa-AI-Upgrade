import express from "express";
import { addToMendList, readMendList } from "./mend-list.js";
import { BILLING_URL, BOOKING_URL } from "./systems.js";

// A status, and the JSON if there is any. A call that got no answer has the status 0.
async function call(url, method = "GET", body) {
  try {
    const headers = body && { "content-type": "application/json" };
    const answer = await fetch(url, { method, headers, body: body && JSON.stringify(body) });
    const text = await answer.text();
    return { status: answer.status, body: text && JSON.parse(text) };
  } catch (err) {
    console.error(`${method} ${url}: ${err.message}`);
    return { status: 0 };
  }
}

// What became of the meal: {bill}, "finished", "no bill" or "not known".
async function orderMeal(ref, meal) {
  const ordered = await call(`${BILLING_URL}/bills`, "POST", { ref, meal });
  if (ordered.status === 201) return ordered.body;
  if (ordered.status === 409) return "finished";
  const found = await call(`${BILLING_URL}/bills?ref=${encodeURIComponent(ref)}`);
  if (found.status !== 200) return "not known";
  return found.body[0] ?? "no bill";
}

// 404 is good news here: the first try did its work, only its answer was lost.
async function giveSeatBack(ref, ticket) {
  for (let tries = 0; tries < 2; tries += 1) {
    const { status } = await call(`${BOOKING_URL}/seats/${ticket}`, "DELETE");
    if (status === 204 || status === 404) return;
  }
  await addToMendList({ ref, ticket, why: "seat not given back" });
}

const app = express();
app.use(express.json());

app.post("/combos", async (req, res) => {
  const { ref, show, seat, meal } = req.body;

  // The seat first: it is the step that we can undo.
  const booked = await call(`${BOOKING_URL}/seats`, "POST", { ref, show, seat });
  if (booked.status === 409) return res.status(409).json({ error: "Seat taken" });
  if (booked.status !== 201) return res.status(502).json({ error: "Booking has a problem" });
  const { ticket } = booked.body;

  const result = await orderMeal(ref, meal);
  if (result.bill) return res.status(201).json({ ref, ticket, bill: result.bill });
  if (result === "not known") {
    await addToMendList({ ref, ticket, why: "bill not known" });
    return res.status(202).json({ ref, ticket, state: "being checked" });
  }
  await giveSeatBack(ref, ticket);
  if (result === "finished") return res.status(409).json({ error: "Meal finished" });
  res.status(502).json({ error: "Billing has a problem" });
});

app.get("/mend-list", async (req, res) => {
  res.json(await readMendList());
});

app.listen(process.env.PORT, () => console.log("Combos are on sale"));
