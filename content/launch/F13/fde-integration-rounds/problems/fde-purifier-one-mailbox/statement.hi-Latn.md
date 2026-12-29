Aisa server banao jo har aane wale mail ko ek insaan ka ticket banaye, aur baad ke mails usi insaan tak pahunchaye. **`server.js` me ye routes likho.** Tumhare paas 60 minute hain.

Water purifier company ki chaar teams ek hi mailbox dekhti hain. Kuch mails ka jawab do baar jaata hai, kuch ka kabhi nahi.

Mail service har mail humein `POST /mails` se bhejti hai, aur **hamara `200` kho jaaye to dobara bhejti hai**:

```json
{"id": "m-1", "from": "sunita@home.example", "subject": "Water on the floor", "text": "It is leaking.", "auto": false}
```

`rules.json`, `teams.json`, aur `mailer.js` se `sendMail({to, subject, text})` diye hue hain. Tickets memory me rakhna kaafi hai.

| Route | Jawab |
|---|---|
| `POST /mails` | `200` `{"ticket": "NW-1001"}`, numbers 1001 se aage |
| `GET /tickets/:ticket` | `200` `{"ticket", "team", "person", "from", "subject", "open", "mails"}`; `mails` mail ids ki list hai, `subject` pehle mail ka |
| `GET /teams/:team` | `200` aur team ke **open** tickets isi form me, sabse purana pehle |
| `POST /tickets/:ticket/close` | `200` aur ticket |

Anjaan ticket ya team par `404`.

**Mail ke saath kya hota hai**

1. `id` pehle aa chuka hai: wahi jawab dobara, aur kuch nahi hota.
2. `auto` `true` hai (automatic reply): `{"ticket": null}`. Na ticket, na mail, warna do machines raat bhar ek doosre ko likhti rahengi.
3. Subject me `[NW-1001]` jaisa number hai (pehla wala gina jaata hai) **aur** mail usi address se hai jisse wo ticket bana tha, letters chhote-bade kaise bhi hon: mail us ticket me jud jaata hai. Ticket band tha to wapas khul jaata hai, usi insaan ke paas.
4. Baaki har mail naya ticket hai, chahe usme kisi aur ka number ho ya anjaan number.

**Naya ticket**

- Team `rules.json` ke us pehle rule ki hai jiska koi word subject ya text me hai: **poora word**, letters chhote-bade kaise bhi. `bill` `Billimoria` me nahi hai. Koi rule fit na ho: `front`.
- Insaan us team ka wo hai jiske paas saari teams milakar sabse kam open tickets hain. Barabar hon to `teams.json` me jo pehle hai.
- Customer ko ek mail jaata hai, subject `[NW-1001] Water on the floor`; text tumhara. Jo mail kisi ticket me judta hai uske liye koi mail nahi jaata.

Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
