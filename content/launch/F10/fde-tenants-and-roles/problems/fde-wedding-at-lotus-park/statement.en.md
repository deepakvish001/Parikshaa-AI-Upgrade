A guard's tap sends "A visitor is at the gate" to a flat. All societies of the install share one line to the message company. On Saturday Lotus Park had a wedding with 400 guests, and by eight no message went out at Tulip Heights: there is **one** count for all.

**Repair `POST /messages` in `messages.js`, so that each society has a limit of its own.**

```json
{"flats": ["A-101", "B-204"], "text": "A visitor is at the gate"}
```

`plans.json` says how many messages a society may send in one minute; a society that is not in it has the number under `default`. A message to one flat counts as one. A minute is a minute of the clock, 09:14:00 to 09:14:59; with the next one the count begins at 0. `now()` in `clock.js` gives the time.

| Case | Answer |
|---|---|
| It fits | `200` and `{"sent": 2, "left": 3}`; `left` is what the society still has in this minute |
| It would go over the limit | `429` and `{"error": "Limit reached", "left": 1}`, with the header `retry-after`: whole seconds until the next minute begins |
| More flats than the whole limit | `400` and an `error`: waiting would not help |
| No flats or no text | `400` and an `error` (done in the starter) |
| `sendAll` in `line.js` fails | `502` and an `error` |

- All or nothing: a refused request sends no message **and uses up nothing**. The same holds if the line fails.
- `sendAll` takes a moment. Several guards may tap **at the same time**, and the limit holds then too.
- All guards of a society share its limit.

The counts may live in memory.
