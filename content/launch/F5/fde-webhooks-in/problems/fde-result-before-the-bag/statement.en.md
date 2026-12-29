Add each lab result to its blood bag, and keep the results that come before their bag. **Finish `server.js`** so that none is lost.

The camps enter their bags in the evening, but the testing lab sends results in the afternoon. We refused them, and now bags stand in the fridges without a blood group.

`store.js` is our register, on another machine: each call takes a little time.

**`POST /lab/results`** `{"id": "r-501", "bag": "KD-204", "test": "group", "value": "O+"}`

| | Status | Answer |
|---|---|---|
| The bag is in the register: add the result | `200` | `{"waiting": false}` |
| It is not there yet: keep the result until it is | `202` | `{"waiting": true}` |

The lab may repeat a result. Take the same `id` once, whether it waits or not; the answer is the one that fits the bag now.

**`POST /bags`** `{"bag": "KD-204", "camp": "karad"}`: `201` and the bag, with the results that waited for it, in the order they came.

```json
{"bag": "KD-204", "camp": "karad", "results": [{"test": "group", "value": "O+"}]}
```

A bag that is there already: `200` and the bag, unchanged.

**`GET /waiting`**: `[{"bag": "KD-204", "results": 1}]`, only bags with waiting results, longest wait first. A bag leaves the list when it is registered.

A result and its bag may come **at the same moment**, in either order. The result must still reach the bag.

`GET /bags/:bag` is ready. For your list memory is enough. The server listens on `process.env.PORT`.
