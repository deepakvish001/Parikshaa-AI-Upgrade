Return everything a visitor bought as one list from two systems, and say so when a system failed. **Write `GET /visitors/:mobile/bought` in `server.js`.**

Tickets are in our booking, food is in the food court's billing. Mr Solanki complained that he had paid twice; billing was down, and our page said he had bought nothing.

```json
{"mobile": "9826041107",
 "bought": [{"at": "2026-12-28T18:05:00+05:30", "kind": "ticket", "what": "Screen 2, 19:00", "paise": 48000},
            {"at": "2026-12-28T13:40:00Z", "kind": "food", "what": "Family tray", "paise": 36000}],
 "total": 84000, "missing": []}
```

`systems.js` shows both addresses with their rows; `what` is the row's `show` or `tray`. Each system is one of these:

- **known**: `200` and a list, even an empty one;
- **never seen**: `404`, this number is not in that system;
- **failed**: any other status, no JSON, a broken line, or no whole answer after `process.env.SIDE_MS` milliseconds.

| The two systems | Status | Our answer |
|---|---|---|
| at least one known | `200` | as above, with the rows we have |
| both never seen | `404` | `{"error": "Nobody bought with this number"}` |
| none known, at least one failed | `502` | `{"error": "We cannot say just now", "missing": […]}` |

- `missing` names the systems that **failed**: `"tickets"`, `"food"`, in this order. Never seen is not missing.
- With something missing, `total` is `null`.
- `bought` goes from the earliest to the latest **moment**. Booking writes Indian time, billing UTC. Leave `at` as it came.

The server listens on `process.env.PORT`; you may use `express`.
