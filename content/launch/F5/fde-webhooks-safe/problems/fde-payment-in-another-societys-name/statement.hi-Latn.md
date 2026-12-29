Hamara server kai housing societies ke khaate rakhta hai, aur sabke payment ek hi address par aate hain. Collector ke saath har society ka apna secret hai. Pichle hafte Nandanvan ke khaate me ₹90,000 ka ek payment dikha jo kisi ne kiya hi nahi tha. Uspar **Palm Court** ke secret ka signature tha, par event me likha tha `"society": "nandanvan"`.

Har message me do header hote hain: `X-Pay-Society`, jaise `palm-court`, aur `X-Pay-Signature`, raw body ka HMAC SHA-256 chhote hex letters me. Secrets `societies.json` me hain.

**`server.js` me `POST /collector/events` theek karo.**

| | Status | Jawab |
|---|---|---|
| `X-Pay-Society` wali society ke secret se signature nahi milta | `401` | `{"error": "Not accepted"}` |
| aisi koi society nahi, ya koi ek header nahi hai | `401` | wahi |
| us society ka secret abhi `""` hai: uska set-up poora nahi hua | `401` | wahi, message kaise bhi sign ho |
| signature milta hai, par event ka `society` kisi aur ka naam hai, ya hai hi nahi | `403` | `{"error": "Another society's event"}` |
| sab sahi | `200` | `{"received": true}`, `keep(society, event)` ke baad |

- `401` aur `403` par kisi bhi khaate me kuch nahi jaata.
- Hamare jawabon se kisi ajnabi ko ye pata na chale ki kaunsi societies hamari customer hain. Isliye teeno `401` ek jaise hain, `constructor` jaise naam par bhi.
- Do societies me flat aur event id ek jaise ho sakte hain.
- `GET /office/:society/payments` taiyaar hai.

Aazmaane ke liye `POST /collector/sign` ko `{"text": "…", "secret": "…"}` do, to signature milta hai. Server `process.env.PORT` par sunta hai.
