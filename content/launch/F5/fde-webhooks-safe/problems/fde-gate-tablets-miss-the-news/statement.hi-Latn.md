Lotus Park ke guards ke paas gate par tablets hain jo dikhate hain ki kis flat ne parking pass ka paisa diya hai. Is baar **hum** bhejne wale hain: payment aate hi hamara server gate ke system ko batata hai. Wo system kabhi bhi restart ho jaata hai, aur tab guards un logon ko lauta dete hain jo paisa de chuke hain.

**`send.js` me `send(event, gate)` likho.** `gate` hai `{"url": "…", "secret": "…"}`. `server.js` ise `POST /events` par bulata hai aur jo ye deta hai wahi jawab me bhejta hai.

**Har koshish** `gate.url` par ek `POST` hai, event JSON me, aur teen headers:

- `X-Event-Id`: event ki `id`
- `X-Time`: **isi** koshish ka samay, `now()`, milliseconds me. 500 ms se zyada purani koshish ko gate mana kar deta hai.
- `X-Signature`: `<X-Time>.<body>` ka HMAC SHA-256, `gate.secret` ke saath, chhote hex letters me

**Phir kya hota hai:**

| Gate ka jawab | Hum |
|---|---|
| `200` se `299` | kaam poora: `{"state": "delivered", "tries": 1}` |
| `429`, `500` aur upar, connection nahi, ya 300 ms me jawab nahi | dobara koshish |
| koi aur status, jaise `400`, `410` ya `302` (uske peeche mat jao) | turant chhod do |

- Zyada se zyada 4 koshish. Unke beech `1000`, `4000` aur `16000` ms ruko, `clock.js` ke `await pause(ms)` se; wo ghadi aage karta hai aur asli samay nahi leta. Aakhri koshish ke baad rukna nahi hai.
- Chhodne par `{"state": "gave up", "tries": 4, "last": 503}`. `last` aakhri status hai, ya `"no answer"`. `send` kabhi throw nahi karta.

`gate.js` gate ka kaam karta hai. `POST /gate/plan` `{"answers": [503, "hang", "drop", 200]}` batata hai ki agli koshishon par wo kya jawab dega; uske baad wo `200` deta hai. `GET /gate/seen` dikhata hai use kya mila, `GET /pauses` aapke intezaar. Server `process.env.PORT` par sunta hai.
