**`server.js` me teen routes likho** jo poore hue scans ek tay samay tak dete hain, aur saaf batate hain ki wo samay kab khatam hua.

Kiran Colour Lab purane negatives scan karti hai, aur parivaar tasveerein hamare server se lete hain. Kisi ne purani files haath se mita di. Der se aaye parivaaron ko "No such scan" dikha, aur unhe laga ki unki tasveerein kho gayi.

Scan `process.env.KEEP_DAYS` din rakha jaata hai, ek din 24 ghante ka, us pal se ginkar jab wo **poora hua**, order hone se nahi. Phir uska samay khatam: theek `keepUntil` ke pal par bhi khatam maana jaata hai.

**`GET /scans/:id`**

```json
{"id": 1, "state": "working"}
{"id": 1, "state": "done", "file": "/scans/1/file", "keepUntil": "2027-02-17T05:30:00.000Z"}
{"id": 1, "state": "expired", "keepUntil": "2027-02-17T05:30:00.000Z"}
```

**`GET /scans/:id/file`**

| | Status | Jawab |
|---|---|---|
| poora hai aur abhi rakha hai | `200` | file, text me |
| abhi ban raha hai | `409` | `{"error": "Not ready"}` |
| samay khatam | `410` | `{"error": "Kept until 2027-02-17T05:30:00.000Z"}` |

Samay khatam hote hi `410` hai, safaai chali ho ya nahi.

**`POST /night/clean`**, har raat ek baar, un files ko hatata hai jinka samay khatam hai. Jawab me abhi hataayi gayi ids hain, chhoti pehle: `{"removed": [1, 4]}`.

Jo id kabhi thi hi nahi, uspar pehle do routes `404` aur `{"error": "No such scan"}` dete hain. Jo scan order hua tha use ye jawab kabhi nahi milta.

Orders aur files `scans.js` me hain. `clock.js` ka `now()` samay milliseconds me deta hai. Server `process.env.PORT` par sunta hai.
