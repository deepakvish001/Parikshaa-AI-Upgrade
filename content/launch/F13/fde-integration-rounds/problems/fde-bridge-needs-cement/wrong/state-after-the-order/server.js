import { readFileSync } from "node:fs";
import express from "express";
import { placeOrder } from "./office.js";

const people = JSON.parse(readFileSync("people.json", "utf8")); // {"farid": ["manager", "accounts"], ...}
const requests = new Map(); // "R-1" -> the request
const onTheirWay = new Set(); // the ids that are being ordered at this moment

function stepsFor(rupees) {
  if (rupees <= 50_000) return ["manager"];
  if (rupees <= 500_000) return ["manager", "accounts"];
  return ["manager", "accounts", "director"];
}

// Whose turn it is follows from the amount and from how many have said yes.
const turnOf = (r) => (r.state === "waiting" ? stepsFor(r.rupees)[r.yes.length] : null);
const show = ({ id, item, rupees, by, state, yes, no, order }) => ({ id, item, rupees, by, state, waitsFor: turnOf({ state, rupees, yes }), yes, no, order });
const mayAnswer = (user, r) => people[user].includes(turnOf(r)) && r.by !== user && !r.yes.includes(user);
const isAmount = (rupees) => Number.isInteger(rupees) && rupees > 0;
const isText = (text) => typeof text === "string" && text.trim() !== "";

async function order(r) {
  if (onTheirWay.has(r.id)) return;
  onTheirWay.add(r.id);
  try {
    r.order = await placeOrder(r);
    r.state = "ordered";
  } catch (err) {
    console.log(`${r.id} was not ordered: ${err.message}`); // it stays approved
  } finally {
    onTheirWay.delete(r.id);
  }
}

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  req.user = req.get("X-User");
  if (!req.user || !Object.hasOwn(people, req.user)) return res.status(401).json({ error: "Who are you?" });
  next();
});

app.param("id", (req, res, next, id) => {
  req.asked = requests.get(id);
  if (!req.asked) return res.status(404).json({ error: "No such request" });
  next();
});

app.post("/requests", (req, res) => {
  const { item, rupees } = req.body ?? {};
  if (!isText(item) || !isAmount(rupees)) return res.status(400).json({ error: "An item and whole rupees, please" });
  const r = { id: `R-${requests.size + 1}`, item, rupees, by: req.user, state: "waiting", yes: [], no: null, order: null };
  requests.set(r.id, r);
  res.status(201).json(show(r));
});

app.post("/requests/:id/answer", async (req, res) => {
  const { user, asked: r } = req;
  const { answer, note } = req.body ?? {};
  if (answer !== "yes" && !(answer === "no" && isText(note))) return res.status(400).json({ error: "Yes, or no with a note" });
  if (r.state !== "waiting") return res.status(409).json({ error: `This request is ${r.state}` });
  if (!mayAnswer(user, r)) return res.status(403).json({ error: "This is not for you to answer" });

  if (answer === "no") {
    r.no = { who: user, note };
    r.state = "refused";
  } else {
    if (r.yes.length + 1 === stepsFor(r.rupees).length) {
      try {
        r.order = await placeOrder(r);
        r.state = "ordered";
      } catch {
        r.state = "approved";
      }
    }
    r.yes.push(user);
  }
  res.json(show(r));
});

app.patch("/requests/:id", (req, res) => {
  const { user, asked: r } = req;
  if (r.by !== user) return res.status(403).json({ error: "Only the one who asked may change it" });
  if (r.state !== "waiting") return res.status(409).json({ error: `This request is ${r.state}` });
  if (!isAmount(req.body?.rupees)) return res.status(400).json({ error: "Whole rupees, please" });
  r.rupees = req.body.rupees;
  r.yes = [];
  res.json(show(r));
});

app.post("/requests/:id/send", async (req, res) => {
  if (req.asked.state !== "approved") return res.status(409).json({ error: `This request is ${req.asked.state}` });
  await order(req.asked);
  res.json(show(req.asked));
});

app.get("/requests/:id", (req, res) => res.json(show(req.asked)));

app.get("/waiting", (req, res) => {
  res.json([...requests.values()].filter((r) => mayAnswer(req.user, r)).map((r) => r.id));
});

app.listen(process.env.PORT, () => console.log("Requests are open"));
