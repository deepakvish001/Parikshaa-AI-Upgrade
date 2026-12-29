Batao ki hamare adapter ke peeche ke do systems me har ek up hai, late hai ya down. **`server.js` me `GET /health` theek karo aur `GET /alive` likho.**

Ek raat ticket counters ruk gaye, aur chalis minute baad pata chala ki hamara apna booking down tha. Help desk ko aisa page chahiye jo bataaye ki **gadbad kis taraf hai**.

`systems.js` `BOOKING_URL` aur `BILLING_URL` export karta hai. Jo system theek hai wo `GET /ping` ka jawab `200` aur `{"ready": true}` deta hai.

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
- **Dono se ek hi pal me poochho**, aur har request par naye sire se. `systems.js` log me likhta hai ki kitne kaam par hain.
- Sirf ye teen fields bhejo: na error texts, na systems ke addresses.

**`GET /alive`** watchman program ke liye hai, jo yahan `200` na aane par hamara adapter restart karta hai. Jawab do `{"alive": true}`, aur kisi system se mat poochho: restart se wo theek nahi honge.

Server `process.env.PORT` par sunta hai; tum `express` use kar sakte ho.
