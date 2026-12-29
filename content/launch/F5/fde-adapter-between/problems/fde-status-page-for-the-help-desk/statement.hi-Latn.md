Ek Saturday raat Bhopal ke counters ruk gaye. Help desk ne humein phone kiya, humne food court ko, unhone wapas humein. Chalis minute baad pata chala ki hamara apna booking system down tha. Help desk ke Firoz ko ek aisa page chahiye jo bataaye ki **gadbad kis taraf hai**.

Hamara adapter do systems ke beech khada hai. `systems.js` `BOOKING_URL` aur `BILLING_URL` export karta hai; jo system theek hai wo `GET /ping` ka jawab `200` aur `{"ready": true}` deta hai. **`server.js` me `GET /health` theek karo aur `GET /alive` likho.**

**`GET /health`**

```json
{"ok": false, "booking": "up", "billing": "late"}
```

| System | Uska word |
|---|---|
| time par `200` aur `{"ready": true}` deta hai | `"up"` |
| `process.env.PING_MS` milliseconds baad bhi poora jawab nahi diya | `"late"` |
| aur kuch bhi: koi aur status, aisa page jo JSON nahi, `"ready": false`, tooti line | `"down"` |

- `ok` tabhi `true` hai jab dono up hon. Tab status `200` hai, warna `503`.
- **Dono se ek hi pal me poochho**, aur har request par naye sire se. `systems.js` log me likhta hai ki kitne systems kaam par hain.
- Sirf ye teen fields, aur kuch nahi: systems ke error texts aur addresses andar hi rehte hain.

**`GET /alive`** machine ke watchman ke liye hai, jo is route se `200` na aate hi hamara adapter restart kar deta hai. Jawab do `{"alive": true}`, aur kisi system se mat poochho: hamare restart se wo theek nahi honge.

Server `process.env.PORT` par sunta hai; aap `express` use kar sakte ho.
