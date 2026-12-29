**The round:** 60 minutes, one page from the customer, one small server.

> Sagar Fuels has a station on the highway near Kolhapur. The tank gauge, the card machines and the big price board come from three firms. When something fails, the attendants phone the wrong firm. Put a page on the screen in the cabin: what works, what does not, and what to do till then. Last time somebody built such a page, 40 open screens asked the card firm so often that they blocked us. And please no alarm for every hiccup.

**Write `GET /status` and `GET /` in `server.js`.** `systems.js` exports three addresses, and each firm speaks in its own way:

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

- **Ask seldom.** The three are asked again only when 30 seconds or more have passed since the last asking began. Until then everybody gets what is known. People who come at the same moment share one asking.
- **No alarm for a hiccup.** At the start every system counts as working. It stops working after **two** failed asks in a row, and works again after one good ask.
- `since` is the time of the asking at which `works` last changed, `null` if it never has. `checkedAt` is the time of the last asking.

**`GET /`** is the page for the cabin, plain HTML from the same knowledge (it asks no more often). For each system that does not work it shows its sentence from `ADVICE` in `advice.js`. If all work: `Everything works.`

`now()` from `clock.js` gives the time in milliseconds; for trying out, `POST /clock` with `{"seconds": 30}` moves it on. The server listens on `process.env.PORT`; you may use `express` and `zod`.
