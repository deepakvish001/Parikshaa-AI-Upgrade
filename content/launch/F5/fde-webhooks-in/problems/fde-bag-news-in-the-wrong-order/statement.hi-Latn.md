Miraj me screen ek aise bag ko "tested" dikha rahi thi jise lab ek ghanta pehle reject kar chuka tha. Dono events humein mile the, par purana wala baad me aaya: delivery fail ho to lab ka system use baad me phir bhejta hai, naye events ke bhi baad.

Lab har bag ke events ko `seq` me 1, 2, 3… number deta hai. Event me sirf wo fields hote hain jo badle:

```json
{"bag": "MJ-118", "seq": 3, "changes": {"status": "rejected"}}
```

**`server.js` poora karo** taaki events kisi bhi kram me aayein, jawab sahi ho.

**`POST /lab/events`**: `200` aur `{"received": true}`.

- Wahi `bag` aur `seq` ek baar aur: phir bhi `200`, aur kuch nahi badalta. Pehla wala rehta hai.
- `bag` text nahi hai ya khaali hai, `seq` 1 se 999 tak ka poora number nahi hai, ya `changes` object nahi hai: `400` aur `{"error": "..."}`, words aapke apne. Kuch nahi badalta.

**`GET /bags/:bag`**: abhi hum kya jaante hain. Upar wale `seq` 3 aur phir `{"status": "collected", "group": "O+"}` wale `seq` 1 ke baad:

```json
{"bag": "MJ-118", "seq": 3, "missing": [2], "fields": {"status": "rejected", "group": "O+"}}
```

- `fields`: har field ki value us event se aati hai jiska `seq` **us field ko badalne walon me sabse bada** hai. `null` bhi baakiyon jaisi ek value hai: `{"fridge": null}` ka matlab hai ki bag ab kisi fridge me nahi hai.
- `seq`: ab tak ka sabse bada number. `missing`: usse chhote wo numbers jo nahi aaye, sabse chhota pehle; support lab se inhe maangta hai.
- Jis bag ke baare me kuch nahi suna: `404` aur `{"error": "No such bag"}`.

Memory kaafi hai. Server `process.env.PORT` par sunta hai.
