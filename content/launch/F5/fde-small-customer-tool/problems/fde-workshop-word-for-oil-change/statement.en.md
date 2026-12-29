A workshop writes `OIL-CHG` on the job card; billing knows only `SV-1001 Engine oil and filter`. The workshops invent a new code every few weeks, and each time Sunil from the front office writes you a mail and waits a day. Give him a page.

`mapping.js` holds the workshop codes, the items of billing and the mapping. **Write both routes in `server.js`.**

**`GET /mapping`**: a form with one select for each workshop code, and a button `Save`.

- The `label` and the `name` of a select are the code. Codes without an item come first; otherwise the order is that of `codes`.
- The options: `— choose —` with an empty value, then the items with their `id` as value and a text such as `SV-1001 Engine oil and filter`. The saved item is chosen.
- An item with `active: false` was withdrawn by billing. It is offered only where it stands already, with ` (withdrawn)` after its name.
- A hidden field `version` holds the version of the mapping.

**`POST /mapping`** saves all changes or none.

| | |
|---|---|
| Good | `version` grows by 1; `303` to `/mapping?saved=1`, where `role="status"` says `Saved.` |
| `version` is not the present one | Somebody else has saved. `409`, and the page with the mapping as it is now |
| A **changed** code has no item or none that billing offers | `422`, and the page with everything as Sunil chose it. For each such code: `OIL-CHG needs a billing item.` |

Both refusals stand in an element with `role="alert"`; the words of the first are yours. A code that was not changed is no mistake, whether it has no item yet or a withdrawn one. A code that was not sent stays as it is; a field that is no code is ignored.

`page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
