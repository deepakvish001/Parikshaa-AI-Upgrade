Handle the lab events we know, and accept and count the types we do not know. **Finish `POST /lab/events` and `GET /lab/unhandled` in `server.js`.**

We answered new kinds of events, such as `fridge.serviced`, with `400`. After a few failures the testing lab switched our address off, and now no news of cleared bags comes either.

An event looks like `{"type": "bag.cleared", "bag": "PN-201"}`. `bags.js` has `clearBag(bag)` and `rejectBag(bag)`.

| `type` | Do | Status | Answer |
|---|---|---|---|
| `bag.cleared` | `clearBag(event.bag)` | `200` | `{"handled": true}` |
| `bag.rejected` | `rejectBag(event.bag)` | `200` | `{"handled": true}` |
| any other text | count it, touch no bag | `200` | `{"handled": false}` |
| missing, empty or not a text | nothing | `400` | `{"error": "No type"}` |

- A new type may also begin with `bag.`, as in `bag.recounted`. It is still "any other text".
- An event of a new type may have other fields and no `bag`.

**`GET /lab/unhandled`** returns each type that nobody handles, with how many came since the server began. With none: `{}`.

```json
{"fridge.serviced": 2, "bag.recounted": 1}
```

The server listens on `process.env.PORT`.
