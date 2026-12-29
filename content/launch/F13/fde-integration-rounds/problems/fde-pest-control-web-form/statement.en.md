**The round:** 60 minutes, one page from the customer, one small server.

> We are Shetty Pest Control in Mangaluru, three teams. People fill in a form on our website. Someone in the office then copies it into the team calendar, and every Monday a few are forgotten. Please put them into the calendar by yourselves, and tell the customer the time at once.

**Write `POST /bookings` in `server.js`.**

```json
{"name": "Kavita Rao", "phone": "+91 98450 12345", "pincode": "575001", "day": "2027-01-18", "half": "morning"}
```

`areas.json` says which team works in which pincode. The calendar is at `CALENDAR_URL` (from `calendar.js`) and wants the header `X-Calendar-Key` with `process.env.CALENDAR_KEY`:

| Call | Answer |
|---|---|
| `GET /free?team=NORTH&day=2027-01-18` | `200` `{"free": ["11:30", "09:00", "15:00"]}`, in no order |
| `POST /visits` with `{team, day, time, name, phone}` | `201` `{"visit": "V-71"}`, or `409` if the time was taken a moment ago |

**Our answers**

| Status | When | Body |
|---|---|---|
| `201` | Booked at the **earliest** free time of the wished half | `{"visit": "V-71", "day": "2027-01-18", "time": "09:00"}` |
| `400` | The name is empty or only spaces, the phone is wrong, `day` is not written like `2027-01-18`, or `half` is neither `morning` nor `afternoon` | `{"error": "…"}`, your words |
| `422` | The pincode is not in `areas.json` | `{"error": "We do not work in this area"}` |
| `409` | Nothing is free in that half | `{"error": "Nothing is free then", "other": ["15:00"]}`: the free times of the other half, earliest first |
| `502` | The calendar fails or answers anything not in its table | `{"error": "The calendar does not answer"}` |

- The morning is every time before `12:00`.
- The calendar takes a phone as ten digits. People write spaces, and `+91` in front: take those away. Anything that is not ten digits then is wrong.
- If a time was taken a moment ago, take the **next** free one of the same half.

The server listens on `process.env.PORT`; you may use `express` and `zod`.
