import express from "express";
import { esc, page } from "./page.js";
import { readPrices, rupees, writePrices } from "./prices.js";
import { readSheet } from "./sheet.js";

const app = express();
app.use(express.urlencoded({ limit: "2mb" })); // a price list may be long
app.use(express.static("public"));

app.get("/prices.json", (req, res) => res.json(readPrices()));

// A workshop corrects one price by hand: price=36000, in paise.
app.post("/prices/:code", async (req, res) => {
  const old = readPrices().list.find((p) => p.code === req.params.code);
  if (old === undefined) return res.status(404).end();
  await oneByOne(() => writePrices([{ ...old, price: Number(req.body.price) }]));
  res.status(204).end();
});

app.get("/import", (req, res) => {
  res.send(page("New price list", `<form method="post" action="/import">
<label for="sheet">Copy the sheet and paste it here</label>
<textarea id="sheet" name="sheet"></textarea>
<button>Preview</button>
</form>`));
});

// The previews so far; the id of the first is 1. What a person has seen is kept here, and only this is written later.
const previews = [];

app.post("/import", (req, res) => {
  const { version, list } = readPrices();
  const old = new Map(list.map((p) => [p.code, p]));
  const preview = { version, changes: [], same: 0, refused: [], imported: false };
  for (const row of readSheet(req.body?.sheet ?? "")) {
    const before = old.get(row.code);
    if (row.error !== undefined) preview.refused.push(row);
    else if (before !== undefined && before.name === row.name && before.price === row.price) preview.same++;
    else preview.changes.push({ code: row.code, name: row.name, price: row.price, before: before?.price });
  }
  previews.push(preview);
  res.redirect(303, `/import/${previews.length}`);
});

app.param("id", (req, res, next, id) => {
  req.preview = previews[Number(id) - 1];
  if (req.preview === undefined) return res.status(404).send(page("No such preview", `<p>Please <a href="/import">paste the sheet again</a>.</p>`));
  next();
});

function previewPage(id, { changes, same, refused, imported }) {
  if (imported) return page("New price list", `<p role="status">Imported: ${changes.length}.</p>`);
  const fresh = changes.filter((c) => c.before === undefined).length;
  const rows = changes.map((c) => {
    const cells = [c.before === undefined ? "New" : "Changed", c.code, c.name, c.before === undefined ? "" : rupees(c.before), rupees(c.price)];
    return `<tr>${cells.map((t) => `<td>${esc(t)}</td>`).join("")}</tr>`;
  });
  const table = `<table>
<thead><tr><th></th><th>Code</th><th>Name</th><th>Price now</th><th>New price</th></tr></thead>
<tbody>${rows.join("\n")}</tbody>
</table>
<form method="post" action="/import/${id}/confirm"><button>Import</button></form>`;
  return page("Preview of the price list", `<p role="status">New: ${fresh}. Changed: ${changes.length - fresh}. Same: ${same}. Refused: ${refused.length}.</p>
<ul>${refused.map((r) => `<li>Line ${r.line}: ${esc(r.error)}</li>`).join("")}</ul>
${changes.length === 0 ? "" : table}`);
}

app.get("/import/:id", (req, res) => res.send(previewPage(Number(req.params.id), req.preview)));

// One writing at a time, the correction by hand too: to look and to write is one step.
let last = Promise.resolve();
function oneByOne(work) {
  const mine = last.then(work);
  last = mine.catch(() => {});
  return mine;
}

app.post("/import/:id/confirm", async (req, res) => {
  const { preview } = req;
  const fits = await oneByOne(async () => {
    if (preview.imported) return true; // a second click: it is done
    if (readPrices().version !== preview.version) return false;
    await writePrices(preview.changes);
    preview.imported = true;
    return true;
  });
  if (fits) return res.redirect(303, `/import/${Number(req.params.id)}`);
  res.status(409).send(page("Not imported", `<p role="alert">The prices have changed since this preview. Nothing was imported. Please <a href="/import">paste the sheet again</a>.</p>`));
});

app.listen(process.env.PORT, () => console.log("The front office is open"));
