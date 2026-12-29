Testing lab ka har message bilkul waisa rakho jaisa aaya, uske baad hi padho. **`server.js` poora karo.**

Lab kehta hai usne bag `9007199254740993` clear kiya; hamari screen `9007199254740992` dikhati hai, jo kisi ke paas nahi. Lab tabhi dekhega jab support uska message bina badle dikhaye.

**`POST /lab/events`**: `Content-Type` `application/vnd.lab.event+json` hai, kabhi kuch aur. Body har haal me lo.

| Body | Status | Jawab |
|---|---|---|
| JSON | `200` | `{"kept": 1}`, message ka number: 1, 2, 3… |
| JSON nahi: beech me kata, ya khaali | `400` | `{"kept": 2, "error": "Not JSON"}`; ye bhi rakha jaata hai, number ke saath |

**`GET /support/messages`**: saare messages, sabse purana pehle.

```json
[{"n": 1, "type": "bag.cleared", "bytes": 48}, {"n": 2, "type": null, "bytes": 21}]
```

- `type` event ka `type` hai; wo text na ho ya ho hi nahi, ya message JSON na ho, to `null`.
- `bytes` body ki lambai hai **bytes me**, jaisi aayi. Ek Hindi akshar ek se zyada byte ka hai.

**`GET /support/messages/:n`**: body byte-dar-byte, apne space aur line break ke saath, `text/plain` me. Aisa message nahi: `404` aur `{"error": "No such message"}`.

Memory kaafi hai. Koi message 100 KB se bada nahi. Server `process.env.PORT` par sunta hai.
