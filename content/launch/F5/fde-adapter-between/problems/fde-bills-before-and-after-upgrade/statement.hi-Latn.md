Food court ki company ek-ek karke cinemas me naya billing software laga rahi hai. Agla kaun sa hai, ye humein koi nahi batata; Ratlam Tuesday raat ko badla, aur Wednesday ko owner ka page khaali tha. **`server.js` aise likho ki unke page ko ek hi shape dikhe, cinema me aaj jo bhi version ho.**

`GET {BILLING_URL}/IND-1/bills` ka address dono versions me wahi hai. Purana ek seedhi list deta hai, naya ek object jisme `"v": 2` hai:

```json
[{"BILLNO": "000812", "DT": "28/12/2026 19:40", "AMT": "356.50", "ITEMS": "PC03*2;CK01", "CANC": "N"}]
{"v": 2, "bills": [{"no": 5120, "at": "2026-12-28T14:15:00Z", "paise": 24000, "lines": [{"code": "PC03", "n": 1}], "state": "paid"}]}
```

Purane me `DT` India ki ghadi se din/mahina/saal hai, `AMT` rupaye me hai, bina `*` ka item ek piece hai, aur cancel hue bill ka `CANC` `"Y"` hai. Naye me `state` `"paid"` hai ya `"void"`, jiska matlab cancelled hai.

Hamara shape, dono ke liye:

```json
{"cinema": "IND-1", "no": 812, "at": "2026-12-28T14:10:00.000Z", "paise": 35650,
 "lines": [{"code": "PC03", "count": 2}, {"code": "CK01", "count": 1}], "cancelled": false}
```

`at` UTC hai, bilkul waisa jaisa `toISOString()` likhta hai.

- **`GET /cinemas/:code/bills`**: `200` aur list, sabse naya pehle. Jo code `cinemas.json` me nahi: `404` aur `{"error": "No such cinema"}`.
- **`GET /bills`**: `200` aur `{"bills": [...], "notRead": []}`, saare cinemas ke bills ek list me, sabse naya pehle.
- **Ek din version 3 aayega.** Kisi aur tarah ka jawab kaise padhna hai, iska andaaza mat lagao. Pehla route `502` aur `{"error": "The billing of RTM-1 has a version we cannot read"}` deta hai; doosra us cinema ke bills chhod deta hai aur uska code `notRead` me daalta hai.

Aaj koi down nahi hai. Server `process.env.PORT` par sunta hai; aap `express` use kar sakte ho.
