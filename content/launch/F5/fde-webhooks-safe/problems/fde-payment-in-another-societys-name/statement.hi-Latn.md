Har payment message ko usi society ke secret se jaancho jisne bheja, aur jo message kisi aur ka naam le use mana karo. **`server.js` me `POST /collector/events` theek karo.**

Hamara server kai housing societies ke khaate rakhta hai, aur saare payments ek address par aate hain. Nandanvan ke khaate me ₹90,000 dikhe jo kisi ne diye hi nahi. Signature **Palm Court** ke secret ka tha, par event me tha `"society": "nandanvan"`.

Har message me do header hote hain: `X-Pay-Society`, jaise `palm-court`, aur `X-Pay-Signature`, raw body ka HMAC SHA-256 chhote hex letters me. Secrets `societies.json` me hain.

| | Status | Jawab |
|---|---|---|
| `X-Pay-Society` wali society ke secret se signature nahi milta | `401` | `{"error": "Not accepted"}` |
| aisi koi society nahi, ya koi header nahi | `401` | wahi |
| us society ka secret abhi `""` hai (set-up poora nahi) | `401` | wahi, message kaise bhi sign ho |
| signature milta hai, par event ka `society` kisi aur ka naam hai, ya hai hi nahi | `403` | `{"error": "Another society's event"}` |
| sab sahi | `200` | `{"received": true}`, `keep(society, event)` ke baad |

- `401` aur `403` par kisi bhi khaate me kuch nahi jaata.
- Teeno `401` ek jaise hain, `constructor` jaise naam par bhi: ajnabi ko pata na chale ki hamare customer kaun hain.
- Do societies me flat aur event id ek jaise ho sakte hain.

`GET /office/:society/payments` taiyaar hai. Aazmaane ke liye `POST /collector/sign` ko `{"text": "…", "secret": "…"}` do, to signature milta hai. Server `process.env.PORT` par sunta hai.
