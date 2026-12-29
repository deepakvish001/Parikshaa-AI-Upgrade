**`server.js` me teen routes likho** ek taxi fleet ke billing niyam ke liye: abhi ke niyam, ek form, aur use save karna.

Raftaar Taxi ke 0 credit days humne code me likh diye the; phir agli fleet ko apna number chahiye tha. Front office ki Gauri aise niyam khud set kare.

`fleets.js` sabke liye wale niyam rakhta hai, aur har fleet ke `own` me **sirf wo jo alag hai**. Jo fleet hai hi nahi: `404`.

**`GET /fleets/taxi/rules`**, billing job ke liye: fleet ka apna niyam ho to wo, warna sabke liye wala abhi ka niyam, chahe head office ne use abhi badla ho.

```json
{"creditDays": 30, "discount": 12, "sms": true, "hasKey": true}
```

**`GET /fleets/taxi/settings`**: ek form, button `Save` ke saath. Fields me sirf fleet ke apne niyam dikhte hain, warna khaali.

| Label | `name` | |
|---|---|---|
| `Credit days` | `creditDays` | Whole number, 0 se 90. Khaali: sabke jaisa |
| `Discount, %` | `discount` | Whole number, 0 se 40. Khaali: sabke jaisa |
| `SMS to the driver` | `sms` | Select: `As for everyone` (khaali value), `Yes` (`yes`), `No` (`no`) |
| `Key of their system` | `key` | Hamesha khaali. **Saved key kabhi page me nahi aati** |

**`POST /fleets/taxi/settings`** ko chaaron fields milte hain. Dono sire ke space nahi gine jaate. Whole number matlab sirf digits, `1e1` nahi.

- Khaali field apna niyam hata deta hai. Sirf khaali `key` saved key ko rehne deta hai.
- Sahi: `303`, `/fleets/taxi/settings?saved=1` par, jahan `role="status"` kehta hai `Saved for Raftaar Taxi.`
- Galat number: `400`, kuch save nahi hota, aur page me likha hua bana rehta hai (key ko chhodkar). `role="alert"` kehta hai `Credit days: a whole number from 0 to 90.` ya `Discount: a whole number from 0 to 40.`, ya dono.

`page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
