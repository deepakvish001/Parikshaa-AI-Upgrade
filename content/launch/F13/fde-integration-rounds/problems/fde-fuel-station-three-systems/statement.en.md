Build a status page that says which of three outside systems work, and what to do when one does not. **Write `GET /status` and `GET /` in `server.js`.** You have 60 minutes.

A fuel station's tank gauge, card machines and price board come from three firms, and the attendants phone the wrong one. An earlier page asked so often that the card firm blocked them. They also want no alarm for every hiccup.

`systems.js` exports three addresses, and each firm answers in its own way:

| Name | Ask | It is well when |
|---|---|---|
| `tanks` | `TANKS_URL/health` | `200` and JSON with `"status"` either `"pass"` or `"warn"` |
| `cards` | `CARDS_URL/ping` | `200` and the text `OK` |
| `board` | `BOARD_URL/state` | `200` and JSON with `"lastSeen"`, a time not more than 5 minutes before `now()` |

Everything else is a failed ask: another status or content, a broken line, no whole answer within `process.env.ASK_MS` milliseconds. Ask the three at the same moment; one that fails must not hide the others.

**`GET /status`**

```json
{"checkedAt": "2027-01-18T04:30:00.000Z", "systems": [
  {"name": "tanks", "works": true, "since": null},
  {"name": "cards", "works": false, "since": "2027-01-18T04:29:30.000Z"},
  {"name": "board", "works": true, "since": null}]}
```

1. **Ask seldom.** Ask the three again only when 30 seconds or more have passed since the last asking began. Until then everybody gets what is known. People who come at the same moment share one asking.
2. **No alarm for a hiccup.** At the start every system counts as working. It stops working after **two** failed asks in a row, and works again after one good ask.
3. `since` is the time of the asking at which `works` last changed, `null` if it never has. `checkedAt` is the time of the last asking.

**`GET /`** is a plain HTML page from the same knowledge; it asks no more often. For each system that does not work it shows its sentence from `ADVICE` in `advice.js`. If all work: `Everything works.`

`now()` from `clock.js` gives the time in milliseconds. For trying out, `POST /clock` with `{"seconds": 30}` moves it on. The server listens on `process.env.PORT`; you may use `express` and `zod`.
