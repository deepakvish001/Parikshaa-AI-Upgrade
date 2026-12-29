import express from "express";
import { adviceFor, sendToBilling } from "./billing.js";
import { allCards, getCard, updateCard } from "./cards.js";
import { esc, page } from "./page.js";

const app = express();
app.use(express.urlencoded());
app.use(express.static("public"));

// The message is read from the card itself, so it is true after a reload too.
function lastMessage(id) {
  const card = getCard(id);
  if (card === undefined) return "";
  const words = card.state === "sent" ? `${card.id} has gone. The bill is ${card.bill}.` : `${card.id} did not go. ${adviceFor(card.reason)}`;
  return `<p role="status">${esc(words)}</p>`;
}

app.get("/failed", (req, res) => {
  const failed = allCards().filter((c) => c.state === "failed");
  const rows = failed.map((c) => `<tr>
  ${[c.id, c.car, c.customer, adviceFor(c.reason), c.tries].map((t) => `<td>${esc(t)}</td>`).join("")}
  <td><form method="post" action="/failed/${encodeURIComponent(c.id)}/retry"><button>Retry ${esc(c.id)}</button></form></td>
</tr>`);
  const table = `<table>
<thead><tr><th>Card</th><th>Car</th><th>Customer</th><th>What to do</th><th>Tries</th><th></th></tr></thead>
<tbody>${rows.join("\n")}</tbody>
</table>`;
  res.send(page("Bills that did not go", lastMessage(req.query.last) + (failed.length === 0 ? "<p>Nothing is waiting.</p>" : table)));
});

// The cards that are on their way to billing now: id → promise.
const onTheWay = new Map();

async function retry(card) {
  updateCard(card.id, { state: "sent" });
  try {
    const bill = await sendToBilling(card);
    updateCard(card.id, { state: "sent", reason: null, tries: card.tries + 1, bill });
  } catch (error) {
    updateCard(card.id, { reason: error.code, tries: card.tries + 1 });
  }
}

app.post("/failed/:id/retry", async (req, res) => {
  const { id } = req.params;
  const card = getCard(id);
  if (card === undefined) return res.status(404).send(page("No such card", `<p>There is no card ${esc(id)}.</p>`));

  if (card.state === "failed") {
    if (!onTheWay.has(id)) onTheWay.set(id, retry(card).finally(() => onTheWay.delete(id)));
    await onTheWay.get(id);
  }
  res.redirect(303, `/failed?last=${encodeURIComponent(id)}`);
});

app.listen(process.env.PORT, () => console.log("The front office is open"));
