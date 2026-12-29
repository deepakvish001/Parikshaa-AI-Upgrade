Tulip Heights poochti hai: "Aapki company me kaun padh sakta hai ki hamare yahan kaun aata hai?" Aaj ka sach ye hai: hamara poora support staff, hamesha, aur kisi ko pata bhi nahi chalega. Society tabhi sign karegi jab har dekhne ka **ek reason, ek ant aur ek record** ho.

**`desk.js` badlo.** Guards aur admins pehle ki tarah apni society ke register me kaam karte hain. `req.person.kind` hai `guard`, `admin` ya `support`; support staff ki koi society nahi hoti.

| Request | Kaun | Jawab |
|---|---|---|
| `POST /look-ins`, saath me `society`, `reason`, `minutes` | support | `201` aur look-in |
| `GET /look-ins` | admin | admin ki society wale look-ins, naya pehle |
| `POST /look-ins/:id/end` | us society ka admin, ya jis support wale ne khola | `200` aur look-in, `until` ab ka time; jo khatam ho chuka wo waisa hi rehta hai |

```json
{"id": 1, "society": "tulip", "by": "dev", "reason": "Ticket 218: slips jump from 40 to 42", "from": "2026-12-29T10:00:00.000Z", "until": "2026-12-29T10:30:00.000Z", "seen": []}
```

- `reason` me 10 ya zyada akshar, dono sire ke space nahi gine jaate; `minutes` 1 se 60 tak ka poora number; society honi chahiye. Warna `400`.
- Support staff `/visits` aur `/visits/:id` ko header `x-look-in: 1` ke saath padhta hai, aisa look-in jo **khud usne** khola ho. Wo `until` se pehle tak chalta hai; `until` par khatam. Sahi look-in na ho: `403`.
- Sirf padhna: support staff ka `POST /visits` `403` hai.
- Har padhna poore address ke saath `seen` me jaata hai, jaise `GET /visits/3`, tab bhi jab aisa visit ho hi nahi (`404`). Mana kiya hua (`403`) nahi jaata.
- Pehle do addresses baakiyon ke liye: `403`. `end` baakiyon ke liye, ya anjaan id: `404`.

Har error me `error` hota hai. Time `clock.js` ka `now()` deta hai. Memory kaafi hai.
