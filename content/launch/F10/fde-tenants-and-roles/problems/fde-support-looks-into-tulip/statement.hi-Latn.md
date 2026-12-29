**`desk.js` badlo** taaki hamara support staff society ka register sirf ek look-in se padh sake: aisa access jisme **ek reason, ek ant aur ek record** ho.

Aaj poora support staff Tulip Heights ke visitors hamesha padh sakta hai, aur kisi ko pata bhi nahi chalega. Society aise sign nahi karegi.

Guards aur admins pehle ki tarah apni society ke register me kaam karte hain. `req.person.kind` hai `guard`, `admin` ya `support`; support staff ki koi society nahi hoti.

| Request | Kaun | Jawab |
|---|---|---|
| `POST /look-ins`, saath me `society`, `reason`, `minutes` | support | `201` aur look-in |
| `GET /look-ins` | admin | admin ki society wale look-ins, naya pehle |
| `POST /look-ins/:id/end` | us society ka admin, ya jisne khola | `200` aur look-in, `until` ab ka time; jo khatam ho chuka wo waisa hi rehta hai |

```json
{"id": 1, "society": "tulip", "by": "dev", "reason": "Ticket 218: slips jump from 40 to 42", "from": "2026-12-29T10:00:00.000Z", "until": "2026-12-29T10:30:00.000Z", "seen": []}
```

1. `reason` me trim ke baad 10 ya zyada akshar; `minutes` 1 se 60 tak ka poora number; society honi chahiye. Warna `400`.
2. Support staff `/visits` aur `/visits/:id` ko header `x-look-in: 1` ke saath padhta hai, aisa look-in jo **khud usne** khola ho. Wo `until` se pehle tak chalta hai, `until` par nahi. Sahi look-in na ho: `403`.
3. Sirf padhna: support staff ka `POST /visits` `403` hai.
4. Har padhna poore address ke saath `seen` me jaata hai, jaise `GET /visits/3`, aisa visit na ho (`404`) tab bhi, par mana hua (`403`) nahi.
5. Table ki pehli do requests baakiyon ke liye: `403`. `end` baakiyon ke liye, ya anjaan id: `404`.

Har error me `error` hota hai. Time `clock.js` ka `now()` deta hai. Memory kaafi hai.
