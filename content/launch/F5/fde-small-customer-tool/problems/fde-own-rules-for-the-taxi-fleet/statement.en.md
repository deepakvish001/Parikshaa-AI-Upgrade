**Write three routes in `server.js`** for the billing rules of one taxi fleet: the rules in force, a form, and saving it.

We wrote the 0 credit days of Raftaar Taxi into the code; then the next fleet wanted its own number. Gauri at the front office should set such rules herself.

`fleets.js` keeps the rules for everyone and, for each fleet, in `own`, **only what is different**. A fleet that does not exist: `404`.

**`GET /fleets/taxi/rules`**, for the billing job: the fleet's own rule if it has one, else the present one for everyone, even if head office changed it just now.

```json
{"creditDays": 30, "discount": 12, "sms": true, "hasKey": true}
```

**`GET /fleets/taxi/settings`**: a form with a button `Save`. Fields show only the fleet's own rules, else they are empty.

| Label | `name` | |
|---|---|---|
| `Credit days` | `creditDays` | Whole number, 0 to 90. Empty: as for everyone |
| `Discount, %` | `discount` | Whole number, 0 to 40. Empty: as for everyone |
| `SMS to the driver` | `sms` | Select: `As for everyone` (empty value), `Yes` (`yes`), `No` (`no`) |
| `Key of their system` | `key` | Always empty. **A saved key never comes into a page** |

**`POST /fleets/taxi/settings`** gets all four fields. Spaces at the ends do not count. A whole number is digits alone, so not `1e1`.

- An empty field removes the own rule. Only an empty `key` keeps the saved key.
- Good: `303` to `/fleets/taxi/settings?saved=1`, where `role="status"` says `Saved for Raftaar Taxi.`
- A wrong number: `400`, nothing is saved, and the page keeps what was typed (not the key). `role="alert"` says `Credit days: a whole number from 0 to 90.` or `Discount: a whole number from 0 to 40.`, or both.

`page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
