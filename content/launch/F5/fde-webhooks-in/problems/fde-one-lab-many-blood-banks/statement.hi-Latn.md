Network ke saare blood banks ne testing lab ko ek hi address diya tha. Lab ke event me bank ka naam hota to hai, par wo naam ek clerk ne lab ke form me haath se likha tha. Kal Miraj bank ki screen par Swargate ke bags dikhe.

Isliye ab har bank ka apna address hoga, jisme ek key hogi. Banks aur unki keys `banks.json` me hain. **`server.js` me routes likho.**

**`POST /lab/:key/events`**, jaise `{"id": 12, "type": "bag.cleared", "bag": "SW-880", "bank": "miraj"}` ke saath

| `:key` | Status | Jawab |
|---|---|---|
| `"open": true` wale bank ki `key` | `200` | `{"received": true}`, aur event us bank ke liye rakha jaata hai |
| `"open": false` wale bank ki `key` (wo humein chhod gaya) | `410` | `{"error": "This address is closed"}` |
| aur kuch bhi, bank ka chhota naam bhi | `404` | `{"error": "No such address"}` |

- **Event kiska hai, ye sirf address batata hai.** Event ke `bank` me jo likha hai use ignore karo, chahe wo koi doosra bank ho ya ho hi nahi.
- Lab har bank ke events 1 se ginta hai. Isliye do banks ke paas `id` 12 ka event ho sakta hai, aur dono rakhe jaate hain.

**`GET /banks/:bank/events`** (`:bank` chhota naam hai, jaise `miraj`): us bank ke events, sabse purana pehle, har ek me sirf `id`, `type` aur `bag`. Abhi tak koi nahi: `[]`. Jo bank list me nahi hai: `404` aur `{"error": "No such bank"}`.

Purana address `/lab/events` hata sakte ho. Memory kaafi hai. Server `process.env.PORT` par sunta hai.
