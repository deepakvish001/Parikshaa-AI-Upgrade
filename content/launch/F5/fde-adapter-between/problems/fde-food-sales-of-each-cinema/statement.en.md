Mrs Pathak runs a chain of cinemas in Madhya Pradesh. Each evening she wants the food sales beside her own ticket sales. The food court's company has its own numbers for its outlets and has never heard of our codes. Its manager sent a list of which outlet is where: `id-map.json`. **Write the two routes in `server.js`.**

`GET {BILLING_URL}/day` answers with every outlet that sold something today:

```json
{"outlets": [{"outlet": "0417", "bills": 61, "paise": 1284000}, {"outlet": "0502", "bills": 3, "paise": 42000}]}
```

**`GET /cinemas/:code/food`**

| `:code` | Status | Answer |
|---|---|---|
| is in the map | `200` | `{"cinema": "IND-1", "outlets": ["0417", "0418"], "bills": 81, "paise": 1680000}` |
| is in `cinemas.json`, but not in the map | `409` | `{"error": "UJN-1 is not joined to an outlet yet"}` |
| is nowhere | `404` | `{"error": "No such cinema"}` |

- A cinema may have several outlets: add them up. `outlets` are in the order of the map.
- An outlet of the map that sold nothing today counts as 0.

**`GET /food`** answers `200` with three lists:

- `cinemas`: `{"cinema", "bills", "paise"}` for each joined cinema, in the order of `cinemas.json`.
- `notJoined`: the codes of our cinemas that are not in the map.
- `unknownOutlets`: billing's rows, as they came, whose outlet is not in the map. This is money that nobody would see otherwise.

**An outlet's number is text.** `"0417"` and `"417"` are two different outlets.

Billing works well today. The server listens on `process.env.PORT`; you may use `express`.
