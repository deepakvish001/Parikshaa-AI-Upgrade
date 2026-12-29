**Round:** 60 minute, customer ka ek page, ek chhota server.

> Hum Pune me gyarah creche chalate hain. Parents kaagaz par batate hain ki hum bachche ki photo chhaap sakte hain ya nahi, trip par le ja sakte hain ya nahi. October me chhoti Ira ki photo hamare newsletter me chhap gayi. Uski maa August me na keh chuki thi. Unka kaagaz humein baad me mila. Humein ek jagah chahiye jo sab jaane, jisse printer pooch sake, aur jo baad me dikha sake ki kisne kya kaha. – Mrs Deshpande

**`server.js` me chaar routes likho.** `book.js` kitaab rakhta hai: `readBook()` saari entries deta hai, sabse purani pehle, aur `addToBook({child, purpose, answer, version, by})` ek jodta hai aur use `no` aur `at` ke saath lautata hai. Kitaab restart ke baad bhi rehti hai. `texts.json` me har purpose ka wo text hai jise parents maante hain, aur uska abhi ka `version`.

| Route | Jawab |
|---|---|
| `POST /children/:child/answers`, body `{"purpose": "photo", "answer": "yes", "version": 3, "by": "Sneha Kulkarni"}` | `201` aur kitaab ki entry |
| `GET /children/:child/answers` | `200` aur is bachche ki saari entries, sabse purani pehle; koi nahi to `[]` |
| `GET /children/:child/may?purpose=photo` | `200` `{"may": true, "why": "said yes"}` |
| `GET /lists/:purpose` | `200` `{"purpose": "photo", "children": ["C-07", "C-12"]}`: jinki abhi permission hai, id se sorted |

**Rules**

- Ek bachche aur ek purpose ka **aakhri** jawab gina jaata hai, chahe kisi ne bhi diya ho. Ek purpose doosre ke baare me kuch nahi kehta.
- Yes ek text ko yes hai. Agar text uske baad badal gaya (uska `version` ab bada hai), to purana yes ab nahi gina jaata.
- `may` sirf `"said yes"` ke saath `true` hai. Warna `why` hai `"never asked"`, `"said no"`, ya `"said yes to an old text"`.
- Naya yes abhi ke version ka hona chahiye: kisi aur par `409` aur `{"error": "The text has changed", "version": 3}`, aur wo likha nahi jaata. **No hamesha liya jaata hai**, version kuch bhi ho: pichhle saal ka kaagaz lekar bhi parent na keh sakta hai.
- `400` aur aapke words me `error`: purpose jo `texts.json` me nahi (har us route par jisme purpose hai), `answer` jo na `yes` hai na `no`, `version` jo whole number nahi, `by` jo nahi hai, khaali hai ya sirf spaces.

Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
