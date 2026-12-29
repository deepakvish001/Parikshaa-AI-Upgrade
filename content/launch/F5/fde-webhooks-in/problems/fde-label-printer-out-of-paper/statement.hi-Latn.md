Lab ke event ka jawab turant do, phir har bag ka label ek ke baad ek chhaapo. **`lab.js` me `POST /lab/events` likho.**

Testing lab jawab ke liye ek second rukta hai. Kal raat hamara server bina paper wale printer ka intezaar karta raha, to lab ne event baar-baar bheja aur har bag ke kai labels nikle.

```json
{"id": "ev-88", "bags": ["PN-501", "PN-502"]}
```

- **Printer ka intezaar kiye bina** `202` aur `{"queued": 2}` bhejo, yaani bags ki ginti, paper na ho tab bhi.
- `bags` gayab hai ya list nahi: `400` aur `{"error": "..."}`, apne words me. Khaali list theek hai: `{"queued": 0}`.

**Uske baad har bag ka label chhaapo**, `printer.js` ke `await print(bag)` se:

- Wo **ek waqt me ek label** chhaapta hai. Label chhapte ya paper ka intezaar karte waqt phir call karo to wo turant reject karta hai, aur wo label kabhi nahi chhapta.
- Labels events ke kram me nikalte hain, event ke andar `bags` ke kram me. Agla event tab bhi aa sakta hai jab purane labels ruke hon.
- Jis bag number ka label nahi ban sakta, jaise `"smudge"`, uspar bhi `print` reject karta hai. Use chhod do aur `console.error` se ek line likho. Baaki saare chhaapo; server chalta rehta hai.

`printer.js` aur `server.js` taiyaar hain. Aazmaane ke liye `POST /printer/paper` paper daalta hai, aur `GET /printer/labels?count=2` do labels hote hi chhape hue labels deta hai. Memory kaafi hai. Server `process.env.PORT` par sunta hai.
