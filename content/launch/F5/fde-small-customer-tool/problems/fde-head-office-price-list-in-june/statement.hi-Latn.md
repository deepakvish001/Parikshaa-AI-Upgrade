**`server.js` me teen routes likho** jo dikhayein ki nayi price list kya badlegi, aur haan ke baad hi use likhein.

June me head office ki list me `1450` ki jagah `14.50` tha, aur shaam tak chaalees workshops me oil change ₹14.50 ka tha. Nandini pehle dekhna chahti hai ki **kya badlega**.

Diya hua, har ek ke upar comment hai: `GET /import` ka form, `readSheet(text)`, `readPrices()`, `writePrices(rows)`.

**`POST /import`** (field `sheet`) sheet ko prices se compare karke preview rakhta hai: `303`, `/import/1` par, phir `/import/2`, aage aise hi. **Koi price nahi likha jaata.**

**`GET /import/1`** use dikhata hai:

- `role="status"`: `New: 1. Changed: 2. Same: 1. Refused: 1.` Changed wo jaana hua code hai jiska price ya naam alag hai.
- Har refused line ek `li` me: `Line 5: SV-1012 has no price that we can read`.
- Ek table, `tbody` me har naye ya badle price ki ek row, sheet ke kram me: `New` ya `Changed`, code, sheet wala naam, abhi ka price (naya ho to khaali), naya price, dono `rupees()` se.
- Neeche button `Import`. Kuch naya ya badla nahi: na table, na button.

**`POST /import/1/confirm`** sirf is preview ki nayi aur badli rows likhta hai, ek hi `writePrices` me: `303`, `/import/1` par. Uske baad wo page `role="status"` me sirf `Imported: 3.` dikhata hai.

- **Do baar confirm**, ek hi pal me bhi: ek baar likha jaata hai, dono baar `303`.
- **Preview ke baad koi bhi price likha gaya ho**, to preview purana ho gaya: `409`, `role="alert"` wala page, aur kuch nahi likha jaata. Ek hi pal me confirm hue do previews par bhi yahi lagta hai.

Jo preview hai hi nahi: `404`. Restart par previews kho sakte hain. `page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
