Mr Solanki stands at the complaints desk in Dewas and says that he paid twice. The clerk types his mobile number and needs **one list from two systems**: tickets are in our booking, food is in the food court's billing. On Sunday billing was down, the page said that he had bought nothing at all, and he became loud. **Write `GET /visitors/:mobile/bought` in `server.js`.**

```json
{"mobile": "9826041107",
 "bought": [{"at": "2026-12-28T18:05:00+05:30", "kind": "ticket", "what": "Screen 2, 19:00", "paise": 48000},
            {"at": "2026-12-28T13:40:00Z", "kind": "food", "what": "Family tray", "paise": 36000}],
 "total": 84000, "missing": []}
```

`systems.js` shows both addresses with their rows; `what` is the row's `show` or `tray`. For each system there are three cases:

- **known**: `200` and a list, even an empty one;
- **never seen**: `404`, this number is not in that system;
- **failed**: any other status, no JSON, a broken line, or no whole answer after `process.env.SIDE_MS` milliseconds.

| The two systems | Status | Our answer |
|---|---|---|
| at least one known | `200` | as above, with the rows we have |
| both never seen | `404` | `{"error": "Nobody bought with this number"}` |
| none known, at least one failed | `502` | `{"error": "We cannot say just now", "missing": […]}` |

- `missing` names the systems that **failed**: `"tickets"`, `"food"`, in this order. Never seen is not missing.
- With something missing, `total` is `null`: half a sum looks like a whole one.
- `bought` goes from the earliest to the latest **moment**. Booking writes Indian time, billing UTC. Leave `at` as it came.

The server listens on `process.env.PORT`; you may use `express`.
