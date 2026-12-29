Somvaar se testing lab naye tarah ke events bhej raha hai, jaise `fridge.serviced`. Hamare server ne har ek ka jawab `400` diya. Lagataar kuch failure ke baad lab ke system ne hamara address band kar diya, aur tab se clear hue bags ki khabar bhi nahi aati.

**`server.js` me `POST /lab/events` aur `GET /lab/unhandled` poora karo.** `bags.js` taiyaar hai, usme `clearBag(bag)` aur `rejectBag(bag)` hain.

Event aisa dikhta hai: `{"type": "bag.cleared", "bag": "PN-201"}`.

| `type` | Kya karna hai | Status | Jawab |
|---|---|---|---|
| `bag.cleared` | `clearBag(event.bag)` | `200` | `{"handled": true}` |
| `bag.rejected` | `rejectBag(event.bag)` | `200` | `{"handled": true}` |
| koi aur text | gin lo, kisi bag ko mat chhuo | `200` | `{"handled": false}` |
| gayab, khaali ya text nahi | kuch nahi | `400` | `{"error": "No type"}` |

- Naya type bhi `bag.` se shuru ho sakta hai, jaise `bag.recounted`. Wo phir bhi "koi aur text" hai.
- Naye type ke event me doosre fields ho sakte hain, aur ho sakta hai `bag` ho hi nahi.

**`GET /lab/unhandled`** hamari team ko batata hai ki lab aisa kya bhejta hai jise koi nahi sambhaalta: har aisa type, aur server shuru hone ke baad kitne aaye.

```json
{"fridge.serviced": 2, "bag.recounted": 1}
```

Abhi tak koi na aaya ho to jawab `{}` hai. Server `process.env.PORT` par sunta hai.
