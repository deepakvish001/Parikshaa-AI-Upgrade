All the blood banks of the network gave the testing lab one and the same address. The lab's events do name a bank, but a clerk typed that name into the lab's form by hand. Yesterday the Miraj bank saw the bags of Swargate on its screen.

So each bank now gets an address of its own, with a key in it. The banks and their keys are in `banks.json`. **Write the routes in `server.js`.**

**`POST /lab/:key/events`** with, for example, `{"id": 12, "type": "bag.cleared", "bag": "SW-880", "bank": "miraj"}`

| `:key` | Status | Answer |
|---|---|---|
| the `key` of a bank with `"open": true` | `200` | `{"received": true}`, and the event is kept for that bank |
| the `key` of a bank with `"open": false` (it left us) | `410` | `{"error": "This address is closed"}` |
| anything else, also a bank's short name | `404` | `{"error": "No such address"}` |

- **The address alone says whose event it is.** What the event writes in `bank` is ignored, even if it is another bank or missing.
- The lab counts the events of each bank from 1. So two banks may both have an event with the `id` 12, and both are kept.

**`GET /banks/:bank/events`** (`:bank` is the short name, such as `miraj`): that bank's events, oldest first, each with `id`, `type` and `bag` only. With none so far: `[]`. A bank that is not in the list: `404` and `{"error": "No such bank"}`.

The old address `/lab/events` may go. Memory is enough. The server listens on `process.env.PORT`.
