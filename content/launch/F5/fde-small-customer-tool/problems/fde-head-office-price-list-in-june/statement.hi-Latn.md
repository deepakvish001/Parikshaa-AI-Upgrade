June me head office ne nayi price list bheji aur humne load kar di. Ek cell me `1450` ki jagah `14.50` tha; shaam tak chaalees workshops me oil change ₹14.50 ka tha. Nandini pehle dekhna chahti hai ki **kya badlega**, aur tab haan kehna chahti hai.

Diya hua hai: `GET /import` ka form, `readSheet(text)`, `readPrices()` aur `writePrices(rows)`; har ek ke upar likha hua padho. **`server.js` me teen routes likho.**

**`POST /import`** (field `sheet`) sheet ko prices se compare karta hai aur preview rakh leta hai: `303`, `/import/1` par, agla `/import/2` par, aur aage aise hi. **Koi price nahi likha jaata.**

**`GET /import/1`** use dikhata hai:

- `role="status"`: `New: 1. Changed: 2. Same: 1. Refused: 1.` Changed wo jaana hua code hai jiska price ya naam alag hai.
- Har refused line ek `li` me: `Line 5: SV-1012 has no price that we can read`.
- Ek table, jiske `tbody` me har naye ya badle price ki ek row, sheet ke kram me: `New` ya `Changed`, code, sheet wala naam, abhi ka price (naya ho to khaali), naya price, dono `rupees()` se.
- Uske neeche button `Import`. Kuch naya ya badla na ho to: na table, na button.

**`POST /import/1/confirm`** sirf is preview ki nayi aur badli rows likhta hai, ek hi `writePrices` me, aur `303` se `/import/1` par bhejta hai. Uske baad wo page `role="status"` me sirf `Imported: 3.` dikhata hai.

- **Do baar confirm**, ek hi pal me bhi: ek baar likha jaata hai, dono baar `303`.
- **Preview ke baad koi bhi price likha gaya ho**, to usne jo dekha wo ab sach nahi: `409`, `role="alert"` wala page, aur kuch nahi likha jaata. Ek hi pal me confirm hue do previews par bhi yahi lagta hai.

Jo preview hai hi nahi: `404`. Restart par previews kho sakte hain. `page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
