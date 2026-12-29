"Lab kehta hai ki unhone bag PN-61 ke baare me bataya tha. Aaya kya?" Blood banks ka support desk ye din me das baar poochhta hai, aur har baar ek developer log padhta hai. Support ko ek list do.

**`events.js` me dono routes likho.** Asli kaam `handle.js` karta hai.

**`POST /lab/events`** `{"id": "ev-7", "type": "bag.cleared", "bag": "PN-61", "donor": {"name": "Asha", "phone": "98200 00000"}}`: pehle event ko likh lo, phir `await handle(event)`.

| `handle` | Status | Jawab | Row ka `state` |
|---|---|---|---|
| abhi kaam par hai | | | `working` |
| `"done"` ya `"ignored"` par resolve hota hai | `200` | `{"received": true}` | wahi word |
| error ke saath reject hota hai | `500` | `{"error": "Try again later"}` | `failed` |

Fail hua event lab phir bhejta hai; uski nayi row banti hai. Failure ki wajah support ke liye hai, lab ke liye kabhi nahi.

**`GET /support/events`**: sabse naya pehle.

```json
{"events": [{"n": 7, "id": "ev-7", "type": "bag.cleared", "bag": "PN-61", "state": "failed", "error": "No fridge"}], "older": 7}
```

- `n` saare events ko aane ke kram me ginta hai: 1, 2, 3… Row me yahi chhe fields hain, donor ka kuch nahi. Event me bag na ho to `bag` `null` hai; `error` us error ka `message` hai, warna `null`.
- `?bag=PN-61` aur `?state=failed` rows chunte hain; dono saath bhi de sakte hain.
- `?limit=` 1 se 50 tak, na diya ho to 20. `?before=7` sirf wo rows deta hai jinka `n` 7 se kam hai.
- `older` is page ka aakhri `n` hai agar uske baad aur chuni hui rows hain, warna `null`. Agle page ke liye support ise `before` me daalta hai.
- `state` in chaar me se nahi, ya `limit` ya `before` aisa poora number nahi (`before` 1 se): `400` aur `{"error": "..."}`, words aapke apne.

Memory kaafi hai. Server `process.env.PORT` par sunta hai.
