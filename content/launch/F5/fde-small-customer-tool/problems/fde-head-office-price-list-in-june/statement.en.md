**Write three routes in `server.js`** that show what a new price list would change, and write it only after a yes.

In June head office's list held `14.50` in place of `1450`, and until evening an oil change cost ₹14.50 in forty workshops. Nandini wants to see **what will change** first.

Given, with a comment above each: the form at `GET /import`, `readSheet(text)`, `readPrices()`, `writePrices(rows)`.

**`POST /import`** (field `sheet`) compares the sheet with the prices and keeps a preview: `303` to `/import/1`, then `/import/2` and so on. **No price is written.**

**`GET /import/1`** shows it:

- `role="status"`: `New: 1. Changed: 2. Same: 1. Refused: 1.` Changed is a known code with another price or another name.
- Each refused line in an `li`: `Line 5: SV-1012 has no price that we can read`.
- A table, one `tbody` row for each new or changed price, in sheet order: `New` or `Changed`, code, name in the sheet, price now (empty if new), new price, both by `rupees()`.
- Below it a button `Import`. Nothing new or changed: no table, no button.

**`POST /import/1/confirm`** writes only the new and changed rows of this preview, in one `writePrices`: `303` to `/import/1`. From then on that page shows only `Imported: 3.` in `role="status"`.

- **Confirmed twice**, also at the same moment: written once, `303` both times.
- **If any price was written since the preview**, it is out of date: `409`, a page with `role="alert"`, and nothing is written. This holds too for two previews confirmed at the same moment.

A preview that does not exist: `404`. Previews may be lost at a restart. `page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
