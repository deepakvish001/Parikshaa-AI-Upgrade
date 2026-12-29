Mrs Pathak Madhya Pradesh me cinemas ki ek chain chalati hain. Har shaam unhe apni ticket sales ke saath food sales bhi chahiye. Food court ki company ke outlets ke apne numbers hain, aur hamare codes usne kabhi sune nahi. Uske manager ne ek list bheji hai ki kaun sa outlet kahan hai: `id-map.json`. **`server.js` me dono routes likho.**

`GET {BILLING_URL}/day` har us outlet ke saath jawab deta hai jisne aaj kuch becha:

```json
{"outlets": [{"outlet": "0417", "bills": 61, "paise": 1284000}, {"outlet": "0502", "bills": 3, "paise": 42000}]}
```

**`GET /cinemas/:code/food`**

| `:code` | Status | Jawab |
|---|---|---|
| map me hai | `200` | `{"cinema": "IND-1", "outlets": ["0417", "0418"], "bills": 81, "paise": 1680000}` |
| `cinemas.json` me hai, par map me nahi | `409` | `{"error": "UJN-1 is not joined to an outlet yet"}` |
| kahin nahi hai | `404` | `{"error": "No such cinema"}` |

- Ek cinema ke kai outlets ho sakte hain: unhe jodo. `outlets` map ke kram me hain.
- Map ka jo outlet aaj kuch nahi becha, wo 0 gina jaata hai.

**`GET /food`** `200` ke saath teen lists deta hai:

- `cinemas`: har jude hue cinema ke liye `{"cinema", "bills", "paise"}`, `cinemas.json` ke kram me.
- `notJoined`: hamare un cinemas ke codes jo map me nahi hain.
- `unknownOutlets`: billing ki wo rows, jaisi aayi waisi hi, jinka outlet map me nahi hai. Ye wo paisa hai jo warna kisi ko dikhta hi nahi.

**Outlet ka number text hai.** `"0417"` aur `"417"` do alag outlets hain.

Aaj billing theek chal raha hai. Server `process.env.PORT` par sunta hai; aap `express` use kar sakte ho.
