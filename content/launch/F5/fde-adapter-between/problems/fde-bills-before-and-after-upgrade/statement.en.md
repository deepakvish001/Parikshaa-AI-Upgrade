The food court's company is bringing new billing software to one cinema after another. Which one is next, nobody tells us; Ratlam changed on a Tuesday night, and on Wednesday the owner's page was empty. **Write `server.js` so that his page sees one shape, whichever version a cinema has today.**

`GET {BILLING_URL}/IND-1/bills` has the same address in both versions. The old one answers with a bare list, the new one with an object that has `"v": 2`:

```json
[{"BILLNO": "000812", "DT": "28/12/2026 19:40", "AMT": "356.50", "ITEMS": "PC03*2;CK01", "CANC": "N"}]
{"v": 2, "bills": [{"no": 5120, "at": "2026-12-28T14:15:00Z", "paise": 24000, "lines": [{"code": "PC03", "n": 1}], "state": "paid"}]}
```

In the old one, `DT` is day/month/year by the clock in India, `AMT` is in rupees, an item without `*` is one piece, and `CANC` is `"Y"` for a cancelled bill. In the new one `state` is `"paid"` or `"void"`, which means cancelled.

Our shape, for both:

```json
{"cinema": "IND-1", "no": 812, "at": "2026-12-28T14:10:00.000Z", "paise": 35650,
 "lines": [{"code": "PC03", "count": 2}, {"code": "CK01", "count": 1}], "cancelled": false}
```

`at` is UTC, exactly as `toISOString()` writes it.

- **`GET /cinemas/:code/bills`**: `200` and the list, newest first. A code that is not in `cinemas.json`: `404` and `{"error": "No such cinema"}`.
- **`GET /bills`**: `200` and `{"bills": [...], "notRead": []}`, the bills of all cinemas in one list, newest first.
- **Version 3 will come one day.** Do not guess how to read an answer of another kind. The first route says `502` and `{"error": "The billing of RTM-1 has a version we cannot read"}`; the second leaves that cinema's bills out and puts its code into `notRead`.

Nobody is down today. The server listens on `process.env.PORT`; you may use `express`.
