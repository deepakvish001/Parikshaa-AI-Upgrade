Hamare payment messages sign karne wala secret badlo, aur purane ko 24 ghante aur chalne do. **`server.js` me routes likho.**

Secret jaanne wala clerk chala gaya. Treasurer hamare yahan naya Saturday ko daalenge, payments collector "Sunday ko kabhi". Pichle saal hamara server turant sirf naya maanne laga, aur ek din ke payment gaye.

`secrets.js` me `readSecrets()` aur `writeSecrets(value)` hain, jo koi bhi JSON value file me rakhte hain. Shuru me wo `{"current": "kept-in-the-drawer", "old": null}` hai.

**`POST /office/secret`** `{"secret": "in-the-blue-almirah"}`:

- Naya secret turant current hota hai. Usse pehle wala 24 ghante ke liye old banta hai; badlaav ke theek 24 ghante baad wo nahi chalta. Usse bhi purana turant khatam.
- Jawab `200` aur `{"oldWorksUntil": "2026-12-27T15:00:00.000Z"}`.
- Text nahi, ya 16 akshar se kam: `400` aur `{"error": "Too short"}`.
- Wahi jo abhi current hai: `409` aur `{"error": "Already in use"}`. Kuch nahi badalta.

**`POST /collector/events`**, current secret se signed, ya old se jab tak wo chalta hai: `200` aur `{"received": true}`. Warna `401` aur `{"error": "Not accepted"}`. `isSigned(req, secret)` taiyaar hai.

**`GET /office/secret`**: `{"old": null}`, ya

```json
{"old": {"worksUntil": "2026-12-27T15:00:00.000Z", "events": 3}}
```

`events` badlaav ke baad old secret par liye gaye message ginta hai. 24 ghante ke baad `old` `null` hai.

**`DELETE /office/secret/old`** old ko abhi khatam karta hai: `204`, old na ho tab bhi.

Kisi jawab me secret kabhi nahi hota. Restart ke baad bhi ye sab waisa hi rehta hai. `/office` ka login tumhara kaam nahi. `now()` milliseconds deta hai. Aazmaane ke liye: `POST /collector/sign`, aur `POST /clock` `{"hours": 5}` ke saath, jo ghadi aage karta hai. Server `process.env.PORT` par sunta hai.
