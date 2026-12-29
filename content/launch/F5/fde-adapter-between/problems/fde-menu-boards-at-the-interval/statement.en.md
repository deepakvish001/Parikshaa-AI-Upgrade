Forty boards in the foyers of a cinema chain show the food court's menu. Each asks our adapter every few seconds, and we ask billing each time. In the interval billing falls over from all these questions, and all boards go black. The menu changes perhaps twice a day. **Give `GET /outlets/:outlet/menu` in `server.js` a memory with an age.**

```json
{"outlet": "0417", "items": [{"name": "Tea", "paise": 3000}], "ageSeconds": 42, "old": false}
```

`ageSeconds` is the time since billing gave us this menu, in whole seconds, rounded down.

1. A menu of **60 seconds or less** is shown from memory. Billing is not asked.
2. Without one, ask `GET {BILLING_URL}/menu/0417`. `200` and a list: keep it and show it, with age 0. `404`: our `404`, `{"error": "No such outlet"}`.
3. **Anything else is a failure**: another status, no JSON, a broken line. Then show the last good menu if it is **30 minutes old or less**, with its true age and `"old": true`. Else `502` and `{"error": "No menu just now"}`.
4. After a failure, leave billing alone for **15 seconds** where this outlet is concerned. Until they are over, answer as in rule 3.
5. When several boards ask for one outlet **at the same moment**, billing gets one question, and all boards get its answer.

Each outlet has its own menu, age and rest.

`stage.js` plays billing and the clock. **Take the time from its `now()`** (milliseconds), not from `Date`: the checks move this clock through the line `app.use(stage)`, so leave that line in place. Billing is never late today.

Memory is enough. The server listens on `process.env.PORT`; you may use `express`.
