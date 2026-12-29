Kiran Colour Lab purane negatives scan karti hai, aur parivaar tasveerein hamare server se leta hai. Pichhle mahine disk bhar gayi thi, to kisi ne purani files haath se mita di. Der se aaye parivaaron ko "No such scan" dikha aur unhone ghabrakar phone kiya: "Kya aapne mere mummy-papa ki shaadi kho di?"

Ab se scan `process.env.KEEP_DAYS` din rakha jaata hai, 24 ghante ka ek din, us pal se ginkar jab wo **poora hua** (usse pehle order kai din ruk sakta hai). Us samay ke khatam hote hi wo gaya, second tak. **`server.js` me teen routes likho.**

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

Samay khatam hote hi `410` hai, safaai hui ho ya nahi.

**`POST /night/clean`** har raat ek baar chalta hai. Wo un files ko hatata hai jinka samay khatam hai, aur jawab me unki id deta hai jo abhi hataayi, chhoti pehle: `{"removed": [1, 4]}`.

Jo id kabhi thi hi nahi uspar pehle do `404` aur `{"error": "No such scan"}` dete hain. Jisne order kiya tha use ye jawab kabhi na mile.

Orders aur files `scans.js` me hain, samay `clock.js` deta hai: `now()`, milliseconds me. Server `process.env.PORT` par sunta hai.
