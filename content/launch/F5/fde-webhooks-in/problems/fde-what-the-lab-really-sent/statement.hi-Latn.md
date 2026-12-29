Testing lab kasam kha kar kehta hai ki usne bag `9007199254740993` clear kiya. Hamari support screen `9007199254740992` dikhati hai, aur aisa bag kisi ke paas nahi. Lab ki team tabhi dekhegi jab hum unka message bilkul waisa dikhayein jaisa hamare paas aaya.

**`server.js` poora karo** taaki support hamesha dekh sake ki asal me kya bheja gaya. Har message ko pehle rakho, phir padho.

**`POST /lab/events`**: lab ka `Content-Type` `application/vnd.lab.event+json` hota hai, kabhi-kabhi kuch aur. Naam jo bhi ho, body le lo.

| Body | Status | Jawab |
|---|---|---|
| JSON | `200` | `{"kept": 1}`, message ka number: 1, 2, 3… |
| JSON nahi: beech me kata hua, ya khaali | `400` | `{"kept": 2, "error": "Not JSON"}` |

Jo message JSON nahi hai wo bhi rakha jaata hai aur use bhi number milta hai.

**`GET /support/messages`**: saare messages, sabse purana pehle.

```json
[{"n": 1, "type": "bag.cleared", "bytes": 48}, {"n": 2, "type": null, "bytes": 21}]
```

- `type` event ka `type` hai; agar wo text nahi hai ya hai hi nahi, ya message JSON nahi hai, to `null`.
- `bytes` body ki lambai hai **bytes me**, jaisi wo aayi. Ek Hindi akshar ek se zyada byte ka hota hai.

**`GET /support/messages/:n`**: body jaisi aayi thi, byte-dar-byte, apne space aur line break ke saath, `text/plain` me. Aisa message nahi: `404` aur `{"error": "No such message"}`.

Memory kaafi hai. Koi message 100 KB se bada nahi. Server `process.env.PORT` par sunta hai.
