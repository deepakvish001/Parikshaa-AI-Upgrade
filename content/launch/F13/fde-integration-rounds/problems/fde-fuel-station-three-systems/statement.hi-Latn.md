**Round:** 60 minute, customer ka ek page, ek chhota server.

> Sagar Fuels ka Kolhapur ke paas highway par ek station hai. Tank gauge, card machines aur bada price board teen alag companies ke hain. Kuch band hota hai to attendants galat company ko phone karte hain. Cabin ki screen par ek page laga do: kya chal raha hai, kya nahi, aur tab tak kya karna hai. Pichhli baar kisi ne aisa page banaya tha to 40 khuli screens ne card company se itni baar poochha ki unhone humein block kar diya. Aur har chhoti hichki par alarm mat bajao.

**`server.js` me `GET /status` aur `GET /` likho.** `systems.js` teen addresses export karta hai, aur har company apni tarah bolti hai:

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

- **Kam poochho.** Teeno se dobara tabhi poochha jaata hai jab pichhla poochhna shuru hue 30 seconds ya zyada ho gaye hon. Tab tak sabko wahi milta hai jo pata hai. Ek hi pal me aane wale log ek hi poochhna share karte hain.
- **Hichki par alarm nahi.** Shuru me har system chalta hua maana jaata hai. Lagataar **do** fail asks ke baad wo band maana jaata hai, aur ek achhe ask ke baad phir chalta hua.
- `since` us poochhne ka time hai jab `works` aakhri baar badla, kabhi nahi badla to `null`. `checkedAt` aakhri poochhne ka time hai.

**`GET /`** cabin ka page hai, usi jaankari se bana saada HTML (isse zyada baar nahi poochha jaata). Jo system nahi chal raha, uske liye `advice.js` ke `ADVICE` se uska sentence dikhao. Sab chal rahe hon to: `Everything works.`

`clock.js` ka `now()` time milliseconds me deta hai; try karne ke liye `POST /clock`, body `{"seconds": 30}`, use aage badhata hai. Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
