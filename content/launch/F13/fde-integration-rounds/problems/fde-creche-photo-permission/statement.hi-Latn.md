Chhota server banao jo parents ke yes aur no jawab rakhe, aur bataye ki creche bachche ki photo use kar sakta hai ya use trip par le ja sakta hai ya nahi. **`server.js` me chaar routes likho.** Tumhare paas 60 minute hain.

Mrs Deshpande ke creches me ye jawab kaagaz par hain. October me ek bachche ki photo chhap gayi, jabki maa August me na keh chuki thi.

Ye diye hue hain

- `book.js`: `readBook()` saari entries deta hai, sabse purani pehle. `addToBook({child, purpose, answer, version, by})` ek jodta hai aur use `no` aur `at` ke saath lautata hai. Book restart ke baad bhi rehti hai.
- `texts.json`: har purpose ka wo text jise parents maante hain, aur uska abhi ka `version`.

| Route | Jawab |
|---|---|
| `POST /children/:child/answers`, body `{"purpose": "photo", "answer": "yes", "version": 3, "by": "Sneha Kulkarni"}` | `201` aur book ki entry |
| `GET /children/:child/answers` | `200` aur is bachche ki saari entries, sabse purani pehle; koi nahi to `[]` |
| `GET /children/:child/may?purpose=photo` | `200` `{"may": true, "why": "said yes"}` |
| `GET /lists/:purpose` | `200` `{"purpose": "photo", "children": ["C-07", "C-12"]}`: jinki abhi permission hai, id se sorted |

**Rules**

1. Ek bachche aur ek purpose ka **aakhri** jawab gina jaata hai, chahe kisi ne bhi diya ho. Ek purpose doosre ke baare me kuch nahi kehta.
2. Yes ek hi text ko yes hai. Agar text uske baad badal gaya (uska `version` ab bada hai), to purana yes ab nahi gina jaata.
3. `may` sirf `"said yes"` ke saath `true` hai. Warna `why` hai `"never asked"`, `"said no"`, ya `"said yes to an old text"`.
4. Naya yes abhi ke version ka hona chahiye. Kisi aur par `409` aur `{"error": "The text has changed", "version": 3}`, aur wo likha nahi jaata.
5. **No hamesha liya jaata hai**, version kuch bhi ho.
6. `400` aur tumhare words me `error`: purpose jo `texts.json` me nahi (har us route par jisme purpose hai), `answer` jo na `yes` hai na `no`, `version` jo whole number nahi, `by` jo nahi hai, khaali hai ya sirf spaces.

Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
