The donor camps type their bags into our register in the evening. The testing lab is quicker: it sends a bag's results in the afternoon. We answered `404 No such bag`; after three tries the lab gave up, and 31 bags stand in the fridges without a blood group.

**Finish `server.js`** so that no result is lost. `store.js` is the register, on another machine: each call takes a little time.

**`POST /lab/results`** `{"id": "r-501", "bag": "KD-204", "test": "group", "value": "O+"}`

| | Status | Answer |
|---|---|---|
| The bag is in the register: add the result | `200` | `{"waiting": false}` |
| It is not there yet: keep the result until it is | `202` | `{"waiting": true}` |

The lab may send a result again. The same `id` is taken once, whether it waits or not; the answer is the one that fits the bag now.

**`POST /bags`** `{"bag": "KD-204", "camp": "karad"}`, from the camp: `201` and the bag, with the results that waited for it, in the order they came.

```json
{"bag": "KD-204", "camp": "karad", "results": [{"test": "group", "value": "O+"}]}
```

A bag that is there already: `200` and the bag as it is; nothing changes.

**`GET /waiting`**, for support: `[{"bag": "KD-204", "results": 1}]`, the bags with waiting results, the one that has waited longest first. A bag leaves the list when it comes into the register.

- A result and its bag may come **at the same moment**, in either order. The result must end up at the bag.

`GET /bags/:bag` is ready. For our own list memory is enough. The server listens on `process.env.PORT`.
