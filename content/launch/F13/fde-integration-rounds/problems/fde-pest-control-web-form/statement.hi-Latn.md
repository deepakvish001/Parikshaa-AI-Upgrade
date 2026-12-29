**Round:** 60 minute, customer ka ek page, ek chhota server.

> Hum Mangaluru ki Shetty Pest Control hain, teen teams. Log hamari website par form bharte hain. Phir office me koi use team calendar me copy karta hai, aur har Monday kuch form reh jaate hain. Aap inhe khud calendar me daal do, aur customer ko time turant bata do.

**`server.js` me `POST /bookings` likho.**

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
| `400` | Naam khaali hai ya sirf spaces, phone galat, `day` `2027-01-18` jaisa nahi likha, ya `half` na `morning` hai na `afternoon` | `{"error": "…"}`, words aapke |
| `422` | Pincode `areas.json` me nahi | `{"error": "We do not work in this area"}` |
| `409` | Us half me kuch free nahi | `{"error": "Nothing is free then", "other": ["15:00"]}`: doosre half ke free times, pehla sabse aage |
| `502` | Calendar fail hota hai ya aisa jawab deta hai jo uski table me nahi | `{"error": "The calendar does not answer"}` |

- `12:00` se pehle ka har time morning hai.
- Calendar phone ko das digits me leta hai. Log spaces aur aage `+91` likhte hain: unhe hata do. Uske baad jo das digits nahi, wo galat hai.
- Koi time abhi-abhi chala gaya ho, to usi half ka **agla** free time lo.

Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
