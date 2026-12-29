Guards ek incident book me likhte hain: ruki hui lift, toota taala, jhagda. Ek hi install kai societies ki book rakhta hai. Tulip Heights ke ek guard ne address ke aakhir me 3 ki jagah 4 likha, aur Lotus Park ke flat D-303 ke jhagde ke baare me padh liya.

**`incidents.js` ke routes theek karo.** Wo apna kaam karte hain, par kisi ke liye bhi. `req.person.society` us insaan ki society hai jo pooch raha hai.

| Request | Jawab |
|---|---|
| `GET /incidents/:id` | `200` aur incident |
| `PATCH /incidents/:id`, saath me `note` | `200` aur incident, ya band ho to `409` |
| `POST /incidents/:id/close` | `200` aur incident, ya pehle se band ho to `409` |
| `POST /reports`, saath me `{"incidents": [1, 5]}` | `201` aur police station ke liye report: `{"id": 1, "society": "tulip", "incidents": […]}`, poore incidents ke saath |
| `GET /reports/:id` | `200` aur report |

**Jo doosri society ka hai, uska jawab bilkul waisa hi hota hai jaise wo cheez hai hi nahi**, aur kuch badalta nahi:

- incident: `404` aur `{"error": "No such incident"}`, uska state jo bhi ho;
- report: `404` aur `{"error": "No such report"}`;
- nayi report jisme aisa ek bhi incident ho: `404` aur `{"error": "No such incident"}`, aur report nahi banti.

Kisi jawab se ye pata nahi chalna chahiye ki padosi ke yahan wo number use me hai. `book.js` saari societies ke incidents aur reports rakhta hai, aur unhe sirf id se dhoondhta hai; use badal nahi sakte.
