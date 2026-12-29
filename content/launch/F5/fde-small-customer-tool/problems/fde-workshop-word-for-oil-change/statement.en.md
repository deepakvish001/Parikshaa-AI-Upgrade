**Write two routes in `server.js`**: a form that maps each workshop code to an item of billing, and the saving of that form.

A workshop writes `OIL-CHG` on the job card; billing knows only `SV-1001 Engine oil and filter`. For each new code Sunil from the front office must mail you and wait a day.

`mapping.js` holds the workshop codes, the billing items and the mapping.

**`GET /mapping`**: a form with one select for each workshop code, and a button `Save`.

- `label` and `name` of a select are the code. Codes without an item come first, else the order of `codes`.
- Options: `— choose —` with an empty value, then the items: `id` as value, text such as `SV-1001 Engine oil and filter`. The saved item is chosen.
- An item with `active: false` is withdrawn. Offer it only where it is saved already, with ` (withdrawn)` after its name.
- A hidden field `version` holds the version of the mapping.

**`POST /mapping`** saves all changes or none.

| | |
|---|---|
| Good | `version` grows by 1; `303` to `/mapping?saved=1`, where `role="status"` says `Saved.` |
| `version` is not the present one: somebody else has saved | `409`, and the page with the mapping as it is now |
| A **changed** code has no item, or none that billing offers | `422`, and the page with everything as Sunil chose it. For each such code: `OIL-CHG needs a billing item.` |

- Both refusals stand in a `role="alert"` element; the words for `409` are yours.
- An unchanged code is no mistake, even with no item or a withdrawn one.
- A code not sent stays as it is. A field that is no code is ignored.

`page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
