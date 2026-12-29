Raftaar Taxi usi waqt paise deta hai: 0 credit days. Front office ki Gauri ne June me hame bataya, humne unke liye code me likh diya, aur July me agli fleet ko 45 chahiye the. Aise niyam wo khud set kare.

`fleets.js` sabke liye wale niyam rakhta hai, aur har fleet ke `own` me **sirf wo jo alag hai**. **`server.js` me teen routes likho.** Jo fleet hai hi nahi: `404`.

**`GET /fleets/taxi/rules`**, billing job ke liye: is fleet par abhi kya lagta hai. Apna niyam ho to wo, warna sabke liye wala, tab bhi jab head office use kal badal de.

```json
{"creditDays": 30, "discount": 12, "sms": true, "hasKey": true}
```

**`GET /fleets/taxi/settings`**: ek form, button `Save` ke saath.

| Label | `name` | |
|---|---|---|
| `Credit days` | `creditDays` | Whole number, 0 se 90. Khaali: sabke jaisa |
| `Discount, %` | `discount` | Whole number, 0 se 40. Khaali: sabke jaisa |
| `SMS to the driver` | `sms` | Select: `As for everyone` (khaali value), `Yes` (`yes`), `No` (`no`) |
| `Key of their system` | `key` | Hamesha khaali. **Saved key kabhi page me nahi aati** |

Fields me fleet ke apne niyam dikhte hain; apna niyam na ho to field khaali hai.

**`POST /fleets/taxi/settings`** ko chaaron fields milte hain. Dono sire ke space nahi gine jaate; whole number sirf digits me likha hota hai, isliye `1e1` whole number nahi hai.

- Khaali field apna niyam hata deta hai. Sirf khaali `key` saved key ko waisa hi chhodta hai.
- Sahi: `303`, `/fleets/taxi/settings?saved=1` par, jahan `role="status"` kehta hai `Saved for Raftaar Taxi.`
- Galat number: `400`, kuch save nahi hota, aur page me likha hua bana rehta hai (key ko chhodkar). `role="alert"` kehta hai `Credit days: a whole number from 0 to 90.` ya `Discount: a whole number from 0 to 40.`, ya dono.

`page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
