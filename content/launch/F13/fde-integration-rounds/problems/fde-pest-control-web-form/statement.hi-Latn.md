Ek route banao jo web form le, team calendar me visit book kare aur customer ko turant time bataye. **`server.js` me `POST /bookings` likho.** Tumhare paas 60 minute hain.

Ek pest control company me koi har form haath se calendar me copy karta hai, aur har hafte kuch reh jaate hain.

```json
{"name": "Kavita Rao", "phone": "+91 98450 12345", "pincode": "575001", "day": "2027-01-18", "half": "morning"}
```

`areas.json` batata hai ki kis pincode me kaun si team kaam karti hai. Calendar `CALENDAR_URL` par hai (`calendar.js` se) aur use header `X-Calendar-Key` me `process.env.CALENDAR_KEY` chahiye:

| Call | Jawab |
|---|---|
| `GET /free?team=NORTH&day=2027-01-18` | `200` `{"free": ["11:30", "09:00", "15:00"]}`, kisi kram me nahi |
| `POST /visits`, body `{team, day, time, name, phone}` | `201` `{"visit": "V-71"}`, ya `409` agar wo time abhi-abhi kisi ne le liya |

**Hamare jawab**

| Status | Kab | Body |
|---|---|---|
| `201` | Maange hue half ke **sabse pehle** free time par booking ho gayi | `{"visit": "V-71", "day": "2027-01-18", "time": "09:00"}` |
| `400` | Naam khaali hai ya sirf spaces, phone galat, `day` `2027-01-18` jaisa nahi likha, ya `half` na `morning` hai na `afternoon` | `{"error": "…"}`, words tumhare |
| `422` | Pincode `areas.json` me nahi | `{"error": "We do not work in this area"}` |
| `409` | Us half me kuch free nahi | `{"error": "Nothing is free then", "other": ["15:00"]}`: doosre half ke free times, sabse pehla aage |
| `502` | Calendar fail hota hai ya aisa jawab deta hai jo uski table me nahi | `{"error": "The calendar does not answer"}` |

**Rules**

1. `12:00` se pehle ka har time morning hai.
2. Calendar phone ko das digits me leta hai. Spaces aur aage ka `+91` hata do. Uske baad jo das digits nahi, wo galat hai.
3. Koi time abhi-abhi chala gaya ho, to usi half ka **agla** free time lo.

Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
