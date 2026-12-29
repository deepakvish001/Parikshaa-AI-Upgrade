Mr Solanki Dewas ke complaints desk par khade hain aur kehte hain ki unhone do baar paise diye. Clerk unka mobile number likhta hai aur use **do systems se ek list** chahiye: tickets hamari booking me hain, khaana food court ke billing me. Sunday ko billing down tha, page ne bataya ki unhone kuch kharida hi nahi, aur wo zor se bolne lage. **`server.js` me `GET /visitors/:mobile/bought` likho.**

```json
{"mobile": "9826041107",
 "bought": [{"at": "2026-12-28T18:05:00+05:30", "kind": "ticket", "what": "Screen 2, 19:00", "paise": 48000},
            {"at": "2026-12-28T13:40:00Z", "kind": "food", "what": "Family tray", "paise": 36000}],
 "total": 84000, "missing": []}
```

`systems.js` me dono addresses aur unki rows dikhti hain; `what` row ka `show` ya `tray` hai. Har system ke teen case hain:

- **known**: `200` aur ek list, khaali ho tab bhi;
- **never seen**: `404`, ye number us system me nahi hai;
- **failed**: koi aur status, JSON nahi, tooti line, ya `process.env.SIDE_MS` milliseconds baad bhi poora jawab nahi.

| Dono systems | Status | Hamara jawab |
|---|---|---|
| kam se kam ek known | `200` | upar jaisa, jo rows hamare paas hain unke saath |
| dono never seen | `404` | `{"error": "Nobody bought with this number"}` |
| koi known nahi, kam se kam ek failed | `502` | `{"error": "We cannot say just now", "missing": […]}` |

- `missing` un systems ke naam deta hai jo **failed** hue: `"tickets"`, `"food"`, isi kram me. Never seen missing nahi hai.
- Kuch missing ho to `total` `null` hai: aadha total poore jaisa dikhta hai.
- `bought` sabse pehle **pal** se sabse baad wale tak jaata hai. Booking Indian time likhta hai, billing UTC. `at` jaisa aaya waisa hi rakho.

Server `process.env.PORT` par sunta hai; aap `express` use kar sakte ho.
