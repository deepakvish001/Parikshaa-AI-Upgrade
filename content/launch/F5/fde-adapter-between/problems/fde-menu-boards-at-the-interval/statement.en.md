Keep each outlet's menu in memory, so that we rarely ask billing and still have a menu when it fails. **Change `GET /outlets/:outlet/menu` in `server.js`.**

Forty boards in a cinema chain ask us for the food court's menu every few seconds, and we ask billing each time. At the interval billing falls over and all boards go black.

```json
{"outlet": "0417", "items": [{"name": "Tea", "paise": 3000}], "ageSeconds": 42, "old": false}
```

`ageSeconds`: whole seconds since billing gave us this menu, rounded down.

1. Show a menu of **60 seconds or less** from memory. Do not ask billing.
2. Without one, ask `GET {BILLING_URL}/menu/0417`. `200` and a list: keep it and show it, with age 0. `404`: our `404`, `{"error": "No such outlet"}`.
3. **Anything else is a failure**: another status, no JSON, a broken line. Then show the last good menu if it is **30 minutes old or less**, with its true age and `"old": true`. Else `502` and `{"error": "No menu just now"}`.
4. After a failure, do not ask billing about this outlet for **15 seconds**. Until then answer as in rule 3.
5. When several boards ask for one outlet **at the same moment**, ask billing once and give all of them its answer.

Each outlet has its own menu, age and rest.

`stage.js` plays billing and the clock. **Take the time from its `now()`** (milliseconds), not from `Date`, and leave the line `app.use(stage)` in place: the checks move the clock through it. Billing is never late today.

Memory is enough. The server listens on `process.env.PORT`; you may use `express`.
