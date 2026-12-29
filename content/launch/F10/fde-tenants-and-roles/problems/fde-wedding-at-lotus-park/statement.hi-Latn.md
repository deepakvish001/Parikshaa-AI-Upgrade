**`messages.js` me `POST /messages` theek karo** taaki har society ki apni message limit ho.

Guard ke ek tap se flat ko "A visitor is at the gate" jaata hai. Shanivaar ko Lotus Park me badi shaadi thi, aur aath baje tak Tulip Heights se koi message nahi nikla: saari societies ki **ek hi** ginti hai.

```json
{"flats": ["A-101", "B-204"], "text": "A visitor is at the gate"}
```

- `plans.json` batata hai ki society ek minute me kitne messages bhej sakti hai. Jo society usme nahi hai, uske liye `default` wala number hai.
- Ek flat ko ek message, ek gina jaata hai.
- Minute ghadi ka minute hai, 09:14:00 se 09:14:59; agle minute ke saath ginti 0 se shuru hoti hai. Time `clock.js` ka `now()` deta hai.

| Case | Jawab |
|---|---|
| Limit me aata hai | `200` aur `{"sent": 2, "left": 3}`; `left` matlab society ke paas is minute me abhi kitne bache |
| Limit se upar jaayega | `429` aur `{"error": "Limit reached", "left": 1}`, saath me header `retry-after`: agla minute shuru hone tak poore seconds |
| Poori limit se bhi zyada flats | `400` aur `error`: intezaar se kuch nahi hoga |
| Flats ya text nahi hai | `400` aur `error` (starter me bana hai) |
| `line.js` ka `sendAll` fail hota hai | `502` aur `error` |

- Sab ya kuch nahi: mana ki gayi request koi message nahi bhejti **aur kuch kharch bhi nahi karti**. Line fail ho tab bhi yahi hai.
- `sendAll` me thoda time lagta hai. Kai guards **ek saath** tap karein tab bhi limit rehni chahiye.
- Ek society ke saare guards ek hi limit share karte hain.

Ginti memory me reh sakti hai.
