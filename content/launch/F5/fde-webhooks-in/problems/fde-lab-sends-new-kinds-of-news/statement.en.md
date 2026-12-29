On Monday the testing lab began to send new kinds of events, such as `fridge.serviced`. Our server answered each one with `400`. After a few failures in a row the lab's system switched our address off, and since then the news of cleared bags does not come either.

**Finish `POST /lab/events` and `GET /lab/unhandled` in `server.js`.** `bags.js` is ready and has `clearBag(bag)` and `rejectBag(bag)`.

An event looks like `{"type": "bag.cleared", "bag": "PN-201"}`.

| `type` | Do | Status | Answer |
|---|---|---|---|
| `bag.cleared` | `clearBag(event.bag)` | `200` | `{"handled": true}` |
| `bag.rejected` | `rejectBag(event.bag)` | `200` | `{"handled": true}` |
| any other text | count it, touch no bag | `200` | `{"handled": false}` |
| missing, empty or not a text | nothing | `400` | `{"error": "No type"}` |

- A new type may begin with `bag.` too, as in `bag.recounted`. It is still "any other text".
- An event of a new type may have other fields and no `bag` at all.

**`GET /lab/unhandled`** tells our team what the lab sends that nobody handles: each such type with how many came since the server began.

```json
{"fridge.serviced": 2, "bag.recounted": 1}
```

With none so far, the answer is `{}`. The server listens on `process.env.PORT`.
