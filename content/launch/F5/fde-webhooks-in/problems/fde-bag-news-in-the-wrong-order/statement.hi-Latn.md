Testing lab ke events se har blood bag ki abhi ki haalat banao, events kisi bhi kram me aayein. **`server.js` poora karo.**

Delivery fail ho to lab event ko baad me phir bhejta hai, naye events ke peeche. Isliye screen ek reject ho chuke bag ko "tested" dikha rahi thi.

Lab har bag ke events ko `seq` me 1, 2, 3… number deta hai. Event me sirf badle hue fields hote hain:

```json
{"bag": "MJ-118", "seq": 3, "changes": {"status": "rejected"}}
```

**`POST /lab/events`** ka jawab `200` aur `{"received": true}` hai.

- Wahi `bag` aur `seq` dobara: phir bhi `200`. Pehla wala rehta hai.
- `bag` text nahi ya khaali hai, `seq` 1 se 999 tak ka poora number nahi, ya `changes` object nahi: `400` aur `{"error": "..."}`, apne words me. Kuch nahi badalta.

**`GET /bags/:bag`** batata hai ki abhi hum kya jaante hain. Upar wale `seq` 3 aur phir `{"status": "collected", "group": "O+"}` wale `seq` 1 ke baad:

```json
{"bag": "MJ-118", "seq": 3, "missing": [2], "fields": {"status": "rejected", "group": "O+"}}
```

- `fields`: har field ki value us event se aati hai jiska `seq` **us field ko badalne walon me sabse bada** hai. `null` bhi ek value hai: `{"fridge": null}` matlab bag ab kisi fridge me nahi.
- `seq`: ab tak ka sabse bada number.
- `missing`: usse chhote wo numbers jo nahi aaye, sabse chhota pehle.
- Jis bag ka koi event nahi: `404` aur `{"error": "No such bag"}`.

Memory kaafi hai. Server `process.env.PORT` par sunta hai.
