import express from "express";
import { codes, items, readMapping, writeMapping } from "./mapping.js";
import { esc, page } from "./page.js";

const app = express();
app.use(express.urlencoded());
app.use(express.static("public"));

// The nightly job reads this.
app.get("/api/mapping", (req, res) => res.json(readMapping()));

// What may be chosen: the active items, and the one that stands there now even if it was withdrawn.
function options(chosen, saved) {
  const offered = items.filter((item) => item.active || item.id === saved);
  return [
    `<option value="">— choose —</option>`,
    ...offered.map((item) => `<option value="${esc(item.id)}"${item.id === chosen ? " selected" : ""}>${esc(`${item.id} ${item.name}${item.active ? "" : " (withdrawn)"}`)}</option>`),
  ].join("");
}

// `chosen` is what the selects show: the saved mapping, or what somebody has just sent.
function mappingPage(message, { version, to }, chosen = to) {
  const inOrder = [...codes.filter((c) => !to[c]), ...codes.filter((c) => to[c])];
  const rows = inOrder.map((code, i) => `<p><label for="c${i}">${esc(code)}</label><br><select id="c${i}" name="${esc(code)}">${options(chosen[code], to[code])}</select></p>`);
  return page("Workshop codes and billing items", `${message}
<form method="post" action="/mapping">
<input type="hidden" name="version" value="${version}">
${rows.join("\n")}
<button>Save</button>
</form>`);
}

const alert = (words) => `<p role="alert">${esc(words)}</p>`;

app.get("/mapping", (req, res) => {
  res.send(mappingPage(req.query.saved === undefined ? "" : `<p role="status">Saved.</p>`, readMapping()));
});

app.post("/mapping", (req, res) => {
  const sent = req.body ?? {};
  const saved = readMapping();
  if (sent.version !== String(saved.version)) {
    return res.status(409).send(mappingPage(alert("Somebody else saved in the meantime. Nothing of yours was saved. This is how it stands now."), saved));
  }

  const to = { ...saved.to };
  const wrong = [];
  for (const code of codes) {
    const id = sent[code];
    if (id === undefined || id === (saved.to[code] ?? "")) continue; // not touched
    if (!items.some((item) => item.active && item.id === id)) wrong.push(code);
    to[code] = id;
  }
  if (wrong.length > 0) {
    return res.status(422).send(mappingPage(alert(wrong.map((code) => `${code} needs a billing item.`).join(" ")), saved, to));
  }

  writeMapping({ version: saved.version + 1, to });
  res.redirect(303, "/mapping?saved=1");
});

app.listen(process.env.PORT, () => console.log("The front office is open"));
