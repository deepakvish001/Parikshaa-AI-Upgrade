Lab ke jaane-pehchaane events sambhaalo, aur anjaan types ko bhi lo aur gino. **`server.js` me `POST /lab/events` aur `GET /lab/unhandled` poora karo.**

Naye tarah ke events, jaise `fridge.serviced`, ka jawab humne `400` diya. Kuch failure ke baad testing lab ne hamara address band kar diya, aur ab clear hue bags ki khabar bhi nahi aati.

Event aisa dikhta hai: `{"type": "bag.cleared", "bag": "PN-201"}`. `bags.js` me `clearBag(bag)` aur `rejectBag(bag)` hain.

| `type` | Kya karna hai | Status | Jawab |
|---|---|---|---|
| `bag.cleared` | `clearBag(event.bag)` | `200` | `{"handled": true}` |
| `bag.rejected` | `rejectBag(event.bag)` | `200` | `{"handled": true}` |
| koi aur text | gin lo, kisi bag ko mat chhuo | `200` | `{"handled": false}` |
| gayab, khaali ya text nahi | kuch nahi | `400` | `{"error": "No type"}` |

- Naya type bhi `bag.` se shuru ho sakta hai, jaise `bag.recounted`. Wo phir bhi "koi aur text" hai.
- Naye type ke event me doosre fields ho sakte hain, aur `bag` na bhi ho.

**`GET /lab/unhandled`** har wo type deta hai jise koi nahi sambhaalta, aur server shuru hone ke baad wo kitne aaye. Koi nahi: `{}`.

```json
{"fridge.serviced": 2, "bag.recounted": 1}
```

Server `process.env.PORT` par sunta hai.
