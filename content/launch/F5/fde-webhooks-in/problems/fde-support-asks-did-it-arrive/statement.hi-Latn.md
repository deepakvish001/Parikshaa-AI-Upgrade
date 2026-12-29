Lab ka har aaya event log karo, aur support ko log page-page karke dhoondhne do. **`events.js` me dono routes likho.**

Support din me das baar poochhta hai ki lab se kisi bag ki khabar aayi ya nahi, aur har baar ek developer log padhta hai.

**`POST /lab/events`** `{"id": "ev-7", "type": "bag.cleared", "bag": "PN-61", "donor": {"name": "Asha", "phone": "98200 00000"}}`: pehle event likh lo, phir `handle.js` ka `await handle(event)`.

| `handle` | Status | Jawab | Row ka `state` |
|---|---|---|---|
| abhi kaam par hai | | | `working` |
| `"done"` ya `"ignored"` par resolve | `200` | `{"received": true}` | wahi word |
| error ke saath reject | `500` | `{"error": "Try again later"}` | `failed` |

Fail hua event lab phir bhejta hai; uski nayi row banti hai. Failure ki wajah lab ko kabhi mat batao.

**`GET /support/events`**: sabse naya pehle.

```json
{"events": [{"n": 7, "id": "ev-7", "type": "bag.cleared", "bag": "PN-61", "state": "failed", "error": "No fridge"}], "older": 7}
```

- `n` saare events ko aane ke kram me ginta hai: 1, 2, 3…
- Row me yahi chhe fields hain, donor ka kuch nahi. Bag na ho to `bag` `null`; `error` us error ka `message` hai, warna `null`.
- `?bag=PN-61` aur `?state=failed` rows chunte hain, akele ya saath.
- `?limit=` 1 se 50 tak, default 20. `?before=7` sirf 7 se kam `n` wali rows deta hai.
- `older` is page ka aakhri `n` hai agar aur chuni hui rows bachi hain, warna `null`. Yahi agle page ka `before` hai.
- `state` in chaar me se nahi, ya `limit` ya `before` aisa poora number nahi (`before` 1 se): `400` aur `{"error": "..."}`, apne words me.

Memory kaafi hai. Server `process.env.PORT` par sunta hai.
