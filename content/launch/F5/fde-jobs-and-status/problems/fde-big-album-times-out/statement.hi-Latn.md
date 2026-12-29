Nagpur ki Kiran Colour Lab photo studios ke liye wedding albums chhaapti hai. Chhote albums nikal jaate hain. Bade album par studio ki screen kuch der ghoomti hai, phir kehti hai `504 Gateway timeout`. Studio dobara daba deta hai, aur lab album do baar chhaap deti hai. Hamara server tabhi jawab deta hai jab aakhri sheet nikal chuki ho, aur uske aage khada gateway itna intezaar nahi karta.

**`server.js` badlo**: order lo, turant jawab do, aur studio ko poochhne ki ek jagah do.

**`POST /albums`** `{"album": "Joshi wedding", "photos": 1200}`

- `202`, header `Location: /jobs/1`, aur `{"id": 1, "state": "working"}`. Id 1, 2, 3… chalte hain.
- `album` nahi hai, ya `photos` 1 ya usse bada poora number nahi hai: `400` aur `{"error": "..."}`, apne words me. Na job banta hai, na id kharch hoti hai.

**`GET /jobs/:id`**

| Album | Jawab |
|---|---|
| chhap raha hai | `{"id": 1, "state": "working"}` |
| nikal chuka hai | `{"id": 1, "state": "done", "sheets": 300}` |
| machine ne rok diya | `{"id": 1, "state": "failed", "error": "Paper jam in printer 2"}` |
| kabhi order hi nahi hua | `404` aur `{"error": "No such job"}` |

`machine.js` ka `printAlbum({ album, photos })` ek promise deta hai: ant me `{ sheets }` ka, ya wo ek error se fail hota hai jiska `message` wajah batata hai. Ek album fail hone ke baad bhi server pehle jaise order leta hai.

Aazmaane ke liye `POST /machine/out` ko `{"album": "Joshi wedding"}` do, to wo album nikal aata hai; saath me `"jam": "Paper jam in printer 2"` ho to wo fail hota hai. Server `process.env.PORT` par sunta hai.
