Har blood bank ko key wala apna webhook address do, aur uske events alag rakho. **`server.js` me routes likho.**

Ab tak saare banks ka ek hi address tha, aur bank ka naam testing lab ka ek clerk haath se likhta tha. Isliye ek bank ko doosre ke bags dikhe. Banks aur unki keys `banks.json` me hain.

**`POST /lab/:key/events`**, jaise `{"id": 12, "type": "bag.cleared", "bag": "SW-880", "bank": "miraj"}` ke saath

| `:key` | Status | Jawab |
|---|---|---|
| `"open": true` wale bank ki `key` | `200` | `{"received": true}`, aur event us bank ke liye rakha jaata hai |
| `"open": false` wale bank ki `key` (wo humein chhod gaya) | `410` | `{"error": "This address is closed"}` |
| aur kuch bhi, bank ka chhota naam bhi | `404` | `{"error": "No such address"}` |

- **Event kiska hai, ye sirf address batata hai.** Event ke `bank` ko ignore karo, wo doosra bank ho ya ho hi nahi.
- Lab har bank ke events 1 se ginta hai. Isliye do banks ke paas `id` 12 ho sakta hai. Dono rakho.

**`GET /banks/:bank/events`** (`:bank` chhota naam hai, jaise `miraj`): us bank ke events, sabse purana pehle, har ek me sirf `id`, `type` aur `bag`. Koi nahi: `[]`. Jo bank list me nahi: `404` aur `{"error": "No such bank"}`.

Purana address `/lab/events` hata sakte ho. Memory kaafi hai. Server `process.env.PORT` par sunta hai.
