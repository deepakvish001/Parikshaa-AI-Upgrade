Ek event doosre system ko signed webhook ki tarah bhejo, aur fail ho to dobara koshish karo. **`send.js` me `send(event, gate)` likho.**

Is baar bhejne wale **hum** hain: hamara server gate ke system ko batata hai ki parking ka paisa kisne diya. Wo kabhi bhi restart ho jaata hai, aur tab guards paisa de chuke logon ko lauta dete hain.

`gate` hai `{"url": "…", "secret": "…"}`. `server.js` `POST /events` par `send` ko bulata hai aur jo wo deta hai wahi jawab me bhejta hai.

**Har koshish** `gate.url` par ek `POST` hai, event JSON me, aur teen headers:

- `X-Event-Id`: event ki `id`
- `X-Time`: **isi** koshish ka samay, `now()`, milliseconds me. 500 ms se zyada purani koshish ko gate mana kar deta hai.
- `X-Signature`: `<X-Time>.<body>` ka HMAC SHA-256, `gate.secret` ke saath, chhote hex letters me

| Gate ka jawab | Hum |
|---|---|
| `200` se `299` | kaam poora: `{"state": "delivered", "tries": 1}` |
| `429`, `500` aur upar, connection nahi, ya 300 ms me jawab nahi | dobara koshish |
| koi aur status, jaise `400`, `410` ya `302` (uske peeche mat jao) | turant chhod do |

- Zyada se zyada 4 koshish karo. Unke beech `clock.js` ke `await pause(ms)` se `1000`, `4000` aur `16000` ms ruko; wo asli samay nahi leta. Aakhri ke baad mat ruko.
- Chhodne par `{"state": "gave up", "tries": 4, "last": 503}` lautao. `last` aakhri status hai, ya `"no answer"`. `send` kabhi throw nahi karta.

`gate.js` gate ka kaam karta hai. `POST /gate/plan` `{"answers": [503, "hang", "drop", 200]}` uske agle jawab tay karta hai; unke baad wo `200` deta hai. `GET /gate/seen` dikhata hai use kya mila, `GET /pauses` tumhare intezaar. Server `process.env.PORT` par sunta hai.
