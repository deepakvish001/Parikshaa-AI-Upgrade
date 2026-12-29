Billing system ke do versions se bills padho aur sabko ek hi shape me lautao. **`server.js` likho.**

Food court ki company bina bataye ek-ek karke cinemas ko upgrade kar rahi hai. Pichle badlaav ke baad owner ka page khaali tha.

`GET {BILLING_URL}/IND-1/bills` ka address dono versions me wahi hai. Purana ek seedhi list deta hai, naya ek object jisme `"v": 2` hai:

```json
[{"BILLNO": "000812", "DT": "28/12/2026 19:40", "AMT": "356.50", "ITEMS": "PC03*2;CK01", "CANC": "N"}]
{"v": 2, "bills": [{"no": 5120, "at": "2026-12-28T14:15:00Z", "paise": 24000, "lines": [{"code": "PC03", "n": 1}], "state": "paid"}]}
```

- Purana: `DT` India ki ghadi se din/mahina/saal hai, `AMT` rupaye me hai, bina `*` ka item ek piece hai, aur cancel hue bill ka `CANC` `"Y"` hai.
- Naya: `state` `"paid"` hai ya `"void"`, jiska matlab cancelled hai.

Hamara shape, dono ke liye:

```json
{"cinema": "IND-1", "no": 812, "at": "2026-12-28T14:10:00.000Z", "paise": 35650,
 "lines": [{"code": "PC03", "count": 2}, {"code": "CK01", "count": 1}], "cancelled": false}
```

`at` UTC hai, bilkul waisa jaisa `toISOString()` likhta hai.

- **`GET /cinemas/:code/bills`**: `200` aur list, sabse naya pehle. Jo code `cinemas.json` me nahi: `404` aur `{"error": "No such cinema"}`.
- **`GET /bills`**: `200` aur `{"bills": [...], "notRead": []}`, saare cinemas ke bills ek list me, sabse naya pehle.
- **Kisi aur tarah ka jawab**, jaise aage kabhi version 3: andaaza mat lagao. Pehla route `502` aur `{"error": "The billing of RTM-1 has a version we cannot read"}` deta hai; doosra us cinema ke bills chhod deta hai aur uska code `notRead` me daalta hai, `cinemas.json` ke kram se.

Aaj koi down nahi hai. Server `process.env.PORT` par sunta hai; tum `express` use kar sakte ho.
