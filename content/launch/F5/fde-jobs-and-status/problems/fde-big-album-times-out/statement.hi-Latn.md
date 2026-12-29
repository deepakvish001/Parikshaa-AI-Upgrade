**`server.js` badlo** taaki wo album ka order le, turant jawab de, aur studio baad me pooch sake ki job kahan tak pahunchi.

Kiran Colour Lab photo studios ke liye wedding albums chhaapti hai. Hamara server tabhi jawab deta hai jab aakhri sheet nikal chuki ho. Bade album par aage khada gateway itna nahi rukta: studio ko `504 Gateway timeout` dikhta hai, wo dobara order karta hai, aur album do baar chhapta hai.

**`POST /albums`** `{"album": "Joshi wedding", "photos": 1200}`

- Sahi: `202`, header `Location: /jobs/1`, aur `{"id": 1, "state": "working"}`. Id 1, 2, 3… chalti hain.
- `album` nahi hai, ya `photos` 1 ya usse bada poora number nahi hai: `400` aur `{"error": "..."}`, apne words me. Na job banta hai, na id kharch hoti hai.

**`GET /jobs/:id`**

| Album | Jawab |
|---|---|
| chhap raha hai | `{"id": 1, "state": "working"}` |
| nikal chuka hai | `{"id": 1, "state": "done", "sheets": 300}` |
| machine ne rok diya | `{"id": 1, "state": "failed", "error": "Paper jam in printer 2"}` |
| kabhi order hi nahi hua | `404` aur `{"error": "No such job"}` |

`machine.js` ka `printAlbum({ album, photos })` `{ sheets }` ka promise deta hai. Wo fail bhi ho sakta hai; tab error ka `message` wajah batata hai. Ek album fail hone ke baad bhi server pehle jaise order leta hai.

Aazmaane ke liye `POST /machine/out` ko `{"album": "Joshi wedding"}` do, to wo album nikal aata hai; saath me `"jam": "Paper jam in printer 2"` ho to wo fail hota hai. Server `process.env.PORT` par sunta hai.
