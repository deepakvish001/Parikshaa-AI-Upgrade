Give each blood bank its own webhook address with a key in it, and keep its events apart. **Write the routes in `server.js`.**

Until now all banks shared one address, and a clerk at the testing lab typed the bank's name by hand. So one bank saw another bank's bags. The banks and their keys are in `banks.json`.

**`POST /lab/:key/events`**, for example with `{"id": 12, "type": "bag.cleared", "bag": "SW-880", "bank": "miraj"}`

| `:key` | Status | Answer |
|---|---|---|
| the `key` of a bank with `"open": true` | `200` | `{"received": true}`, and the event is kept for that bank |
| the `key` of a bank with `"open": false` (it left us) | `410` | `{"error": "This address is closed"}` |
| anything else, also a bank's short name | `404` | `{"error": "No such address"}` |

- **The address alone says whose event it is.** Ignore `bank` in the event, also if it is another bank or missing.
- The lab counts each bank's events from 1. So two banks may both have an `id` 12; keep both.

**`GET /banks/:bank/events`** (`:bank` is the short name, such as `miraj`): that bank's events, oldest first, each with `id`, `type` and `bag` only. With none: `[]`. A bank that is not in the list: `404` and `{"error": "No such bank"}`.

The old address `/lab/events` may go. Memory is enough. The server listens on `process.env.PORT`.
