import express from "express";
import { readCards } from "./cards.js";
import { esc, page } from "./page.js";

const app = express();
app.use(express.static("public"));

const MOST = 20;

// "MH 15 AB 1203", "mh-15-ab-1203" and "MH15AB1203" are one number.
const squeeze = (text) => text.toLowerCase().replace(/[\s-]/g, "");

app.get("/cards", async (req, res) => {
  const typed = String(req.query.q ?? "").trim();
  const form = `<form action="/cards">
  <label for="q">Car number, phone or name</label>
  <input id="q" name="q" value="${esc(typed)}">
  <button>Search</button>
</form>`;

  const number = squeeze(typed);
  if (number === "") {
    return res.send(page("Find a car", `${form}<p role="status">Type a car number, a phone or a name.</p>`));
  }

  const { syncedAt, cards } = await readCards();
  const name = typed.toLowerCase();
  const all = cards
    .filter((c) => squeeze(c.car).includes(number) || squeeze(c.phone).includes(number) || c.name.toLowerCase().includes(name))
    ;
  const found = all.slice(0, MOST).sort((a, b) => (a.at < b.at ? 1 : -1));

  if (found.length === 0) {
    return res.send(page("Find a car", `${form}<p role="status">No card for "${esc(typed)}". The last sync was at ${esc(syncedAt)}.</p>`));
  }

  const count = `Found: ${found.length}.${found.length > MOST ? ` The newest ${MOST} are below.` : ""}`;
  const rows = found.slice(0, MOST).map((c) => `<tr>${[c.car, c.name, c.phone, c.work, c.at.slice(0, 10)].map((t) => `<td>${esc(t)}</td>`).join("")}</tr>`);
  res.send(page("Find a car", `${form}
<p role="status">${count}</p>
<table>
<thead><tr><th>Car</th><th>Name</th><th>Phone</th><th>Work</th><th>Day</th></tr></thead>
<tbody>${rows.join("\n")}</tbody>
</table>`));
});

app.listen(process.env.PORT, () => console.log("The front office is open"));
