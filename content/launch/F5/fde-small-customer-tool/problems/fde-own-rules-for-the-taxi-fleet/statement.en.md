Raftaar Taxi pays on the spot: 0 credit days. Gauri at the front office told us so in June, we wrote it into the code for them, and in July the next fleet wanted 45. She should set such rules herself.

`fleets.js` keeps the rules for everyone and, for each fleet, in `own`, **only what is different**. **Write three routes in `server.js`.** A fleet that does not exist: `404`.

**`GET /fleets/taxi/rules`**, for the billing job: what holds for this fleet now. Its own rule if it has one, else the one for everyone, also when head office changes that tomorrow.

```json
{"creditDays": 30, "discount": 12, "sms": true, "hasKey": true}
```

**`GET /fleets/taxi/settings`**: a form with the button `Save`.

| Label | `name` | |
|---|---|---|
| `Credit days` | `creditDays` | Whole number, 0 to 90. Empty: as for everyone |
| `Discount, %` | `discount` | Whole number, 0 to 40. Empty: as for everyone |
| `SMS to the driver` | `sms` | Select: `As for everyone` (empty value), `Yes` (`yes`), `No` (`no`) |
| `Key of their system` | `key` | Always empty. **A saved key never comes into a page** |

The fields show the fleet's own rules; without one, the field is empty.

**`POST /fleets/taxi/settings`** gets all four fields. Spaces at the ends do not count; a whole number is written in digits alone, so `1e1` is none.

- An empty field takes the own rule away. Only an empty `key` leaves the saved key as it is.
- Good: `303` to `/fleets/taxi/settings?saved=1`, where `role="status"` says `Saved for Raftaar Taxi.`
- A wrong number: `400`, nothing is saved, and the page keeps what was typed (but for the key). `role="alert"` says `Credit days: a whole number from 0 to 90.` or `Discount: a whole number from 0 to 40.`, or both.

`page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
