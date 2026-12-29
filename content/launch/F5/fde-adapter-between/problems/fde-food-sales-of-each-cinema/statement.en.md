Add up the food court's sales for each cinema, with a map from its outlet numbers to our cinema codes. **Write the two routes in `server.js`.**

Mrs Pathak, who runs the cinemas, wants these sales every evening. The food court does not know our codes, so its manager sent `id-map.json`: which outlet is where.

`GET {BILLING_URL}/day` lists every outlet that sold something today:

```json
{"outlets": [{"outlet": "0417", "bills": 61, "paise": 1284000}, {"outlet": "0502", "bills": 3, "paise": 42000}]}
```

**`GET /cinemas/:code/food`**

| `:code` | Status | Answer |
|---|---|---|
| is in the map | `200` | `{"cinema": "IND-1", "outlets": ["0417", "0418"], "bills": 81, "paise": 1680000}` |
| is in `cinemas.json`, but not in the map | `409` | `{"error": "UJN-1 is not joined to an outlet yet"}` |
| is nowhere | `404` | `{"error": "No such cinema"}` |

- Add up all outlets of a cinema. `outlets` are in the order of the map.
- An outlet that sold nothing today counts as 0.

**`GET /food`**: `200` and three lists.

- `cinemas`: `{"cinema", "bills", "paise"}` for each joined cinema, in the order of `cinemas.json`.
- `notJoined`: the codes of our other cinemas.
- `unknownOutlets`: billing's rows, as they came, whose outlet is not in the map.

**An outlet's number is text:** `"0417"` and `"417"` are two outlets.

Billing works well today. The server listens on `process.env.PORT`; you may use `express`.
