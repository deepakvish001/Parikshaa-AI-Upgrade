Ek status page banao jo bataye ki bahar ke teen systems me se kaunse chal rahe hain, aur koi na chale to kya karna hai. **`server.js` me `GET /status` aur `GET /` likho.** Tumhare paas 60 minute hain.

Ek fuel station ke tank gauge, card machines aur price board teen companies ke hain, aur attendants galat company ko phone karte hain. Pehle wala page itni baar poochhta tha ki card company ne block kar diya. Har chhoti hichki par alarm bhi nahi chahiye.

`systems.js` teen addresses export karta hai, aur har company apni tarah jawab deti hai:

| Naam | Kahan poochho | Theek kab hai |
|---|---|---|
| `tanks` | `TANKS_URL/health` | `200` aur JSON jisme `"status"` `"pass"` ya `"warn"` hai |
| `cards` | `CARDS_URL/ping` | `200` aur text `OK` |
| `board` | `BOARD_URL/state` | `200` aur JSON jisme `"lastSeen"` hai, `now()` se zyada se zyada 5 minute pehle ka time |

Baaki sab fail ask hai: koi aur status ya content, tooti line, ya `process.env.ASK_MS` milliseconds me poora jawab nahi. Teeno se ek hi pal me poochho; ek fail ho to baaki do chhupne nahi chahiye.

**`GET /status`**

```json
{"checkedAt": "2027-01-18T04:30:00.000Z", "systems": [
  {"name": "tanks", "works": true, "since": null},
  {"name": "cards", "works": false, "since": "2027-01-18T04:29:30.000Z"},
  {"name": "board", "works": true, "since": null}]}
```

1. **Kam poochho.** Teeno se dobara tabhi poochho jab pichhla poochhna shuru hue 30 seconds ya zyada ho gaye hon. Tab tak sabko wahi milta hai jo pata hai. Ek hi pal me aane wale log ek hi poochhna share karte hain.
2. **Hichki par alarm nahi.** Shuru me har system chalta hua maana jaata hai. Lagataar **do** fail asks ke baad wo band maana jaata hai, aur ek achhe ask ke baad phir chalta hua.
3. `since` us poochhne ka time hai jab `works` aakhri baar badla, kabhi nahi badla to `null`. `checkedAt` aakhri poochhne ka time hai.

**`GET /`** usi jaankari se bana saada HTML page hai; isse zyada baar nahi poochha jaata. Jo system nahi chal raha, uske liye `advice.js` ke `ADVICE` se uska sentence dikhao. Sab chal rahe hon to: `Everything works.`

`clock.js` ka `now()` time milliseconds me deta hai. Try karne ke liye `POST /clock`, body `{"seconds": 30}`, use aage badhata hai. Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
