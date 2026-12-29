Orchid Towers ka clerk chala gaya, aur use wo secret pata tha jisse payments collector apne message sign karta hai. Shanivaar raat treasurer hamare app me naya secret daalenge. Collector ke log apni taraf use "Sunday ko kabhi" daalenge. Pichle saal isme ek din ke payment gaye: hamara server turant sirf naya secret maanne laga tha. Is baar **kuch der dono chalne chahiye**.

`secrets.js` me `readSecrets()` aur `writeSecrets(value)` hain; wo koi bhi JSON value file me rakhte hain. Shuru me usme `{"current": "kept-in-the-drawer", "old": null}` hai. **`server.js` me routes likho.** `/office` ke aage office ka login hai, wo aapka kaam nahi.

**`POST /office/secret`** `{"secret": "in-the-blue-almirah"}`:

- Naya secret turant current ho jaata hai. Usse pehle wala old ban jaata hai aur 24 ghante aur chalta hai. Usse bhi purana turant khatam.
- `200` aur `{"oldWorksUntil": "2026-12-27T15:00:00.000Z"}`.
- Text nahi hai, ya 16 akshar se kam: `400` aur `{"error": "Too short"}`.
- Wahi jo abhi current hai (treasurer ne do baar dabaya): `409` aur `{"error": "Already in use"}`. Kuch nahi badalta.

**`POST /collector/events`**: current secret se signed, ya old se jab tak wo chalta hai: `200` aur `{"received": true}`. Warna `401` aur `{"error": "Not accepted"}`. `isSigned(req, secret)` taiyaar hai.

**`GET /office/secret`** batata hai ki collector ne badla ya nahi: `{"old": null}`, ya

```json
{"old": {"worksUntil": "2026-12-27T15:00:00.000Z", "events": 3}}
```

`events` badlaav ke baad se old secret par liye gaye message ginta hai. 24 ghante poore hone par `old` `null` hai.

**`DELETE /office/secret/old`** old ko abhi khatam karta hai: `204`, old na ho tab bhi.

Kisi jawab me secret kabhi nahi hota. Restart ke baad bhi ye sab waisa hi rehta hai. `now()` milliseconds deta hai. Aazmaane ke liye `POST /collector/sign` hai, aur `POST /clock` `{"hours": 5}` ke saath, jo ghadi aage karta hai. Server `process.env.PORT` par sunta hai.
