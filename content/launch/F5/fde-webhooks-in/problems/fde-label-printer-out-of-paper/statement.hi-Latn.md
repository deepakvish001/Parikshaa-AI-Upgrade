Testing lab jab kuch bags clear karta hai to ek event bhejta hai, aur hamara server har bag ka label chhaapta hai. Lab ka system jawab ke liye ek second rukta hai. Kal raat printer me paper nahi tha: hamara server ruka raha, lab ne haar maan kar event baar-baar bheja, aur subah 60 bags ke 300 labels nikle.

**`lab.js` me `POST /lab/events` likho.** `printer.js` aur `server.js` taiyaar hain.

```json
{"id": "ev-88", "bags": ["PN-501", "PN-502"]}
```

- **Printer ka intezaar kiye bina** `202` aur `{"queued": 2}` bhejo, yaani bags ki ginti, paper na ho tab bhi.
- `bags` nahi hai ya list nahi hai: `400` aur `{"error": "..."}`, words aapke apne. Khaali list theek hai: `{"queued": 0}`.

**Uske baad har bag ka label chhaapo**, `printer.js` ke `await print(bag)` se:

- Wo **ek waqt me ek label** chhaapta hai. Label chhapte waqt, ya paper ka intezaar karte waqt use phir call karoge to wo turant reject karta hai aur wo label kabhi nahi chhapta.
- Labels events ke kram me nikalte hain, event ke andar `bags` ke kram me. Agla event tab bhi aa sakta hai jab purane labels ruke hue hon.
- Jis bag number ka label nahi ban sakta, jaise `"smudge"`, uske liye bhi `print` reject karta hai. Use chhod do aur `console.error` se ek line likho. Baaki saare labels chhapte hain, aur server chalta rehta hai.

Nateeja dekhne ke liye: `POST /printer/paper` paper daalta hai, aur `GET /printer/labels?count=2` do labels hote hi chhape hue labels deta hai. Memory kaafi hai. Server `process.env.PORT` par sunta hai.
