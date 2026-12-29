Har cinema ke liye food court ki sales jodo, us map se jo uske outlet numbers ko hamare cinema codes se milata hai. **`server.js` me dono routes likho.**

Cinemas chalane wali Mrs Pathak ko har shaam ye sales chahiye. Food court hamare codes nahi jaanta, isliye uske manager ne `id-map.json` bheja: kaun sa outlet kahan hai.

`GET {BILLING_URL}/day` har wo outlet deta hai jisne aaj kuch becha:

```json
{"outlets": [{"outlet": "0417", "bills": 61, "paise": 1284000}, {"outlet": "0502", "bills": 3, "paise": 42000}]}
```

**`GET /cinemas/:code/food`**

| `:code` | Status | Jawab |
|---|---|---|
| map me hai | `200` | `{"cinema": "IND-1", "outlets": ["0417", "0418"], "bills": 81, "paise": 1680000}` |
| `cinemas.json` me hai, par map me nahi | `409` | `{"error": "UJN-1 is not joined to an outlet yet"}` |
| kahin nahi hai | `404` | `{"error": "No such cinema"}` |

- Cinema ke saare outlets jodo. `outlets` map ke kram me hain.
- Jis outlet ne aaj kuch nahi becha, wo 0 gina jaata hai.

**`GET /food`**: `200` aur teen lists.

- `cinemas`: har jude hue cinema ke liye `{"cinema", "bills", "paise"}`, `cinemas.json` ke kram me.
- `notJoined`: hamare baaki cinemas ke codes.
- `unknownOutlets`: billing ki wo rows, jaisi aayi waisi hi, jinka outlet map me nahi hai.

**Outlet ka number text hai:** `"0417"` aur `"417"` do outlets hain.

Aaj billing theek chal raha hai. Server `process.env.PORT` par sunta hai; tum `express` use kar sakte ho.
