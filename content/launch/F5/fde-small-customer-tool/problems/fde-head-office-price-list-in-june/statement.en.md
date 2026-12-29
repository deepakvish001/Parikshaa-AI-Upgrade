In June head office sent the new price list, and we loaded it. One cell held `14.50` in place of `1450`; until evening an oil change cost ₹14.50 in forty workshops. Nandini wants to see first **what will change**, and then say yes.

Given: the form at `GET /import`, `readSheet(text)`, `readPrices()` and `writePrices(rows)`; read what stands above each. **Write three routes in `server.js`.**

**`POST /import`** (field `sheet`) compares the sheet with the prices and keeps the preview: `303` to `/import/1`, the next to `/import/2` and so on. **No price is written.**

**`GET /import/1`** shows it:

- `role="status"`: `New: 1. Changed: 2. Same: 1. Refused: 1.` Changed is a known code with another price or another name.
- Each refused line in an `li`: `Line 5: SV-1012 has no price that we can read`.
- A table, in its `tbody` a row for each new or changed price, in the order of the sheet: `New` or `Changed`, code, name of the sheet, price now (empty if new), new price, both by `rupees()`.
- Below it the button `Import`. If nothing is new or changed: neither table nor button.

**`POST /import/1/confirm`** writes just the new and changed rows of this preview, in one `writePrices`, and answers `303` to `/import/1`. From then on that page shows only `Imported: 3.` in `role="status"`.

- **Confirmed twice**, also at the same moment: written once, `303` both times.
- **If any price was written since the preview**, she has seen something that is no longer true: `409`, a page with `role="alert"`, and nothing is written. This holds too for two previews that are confirmed at the same moment.

A preview that does not exist: `404`. Previews may be lost at a restart. `page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
