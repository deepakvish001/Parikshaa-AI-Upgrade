Ek bank deposit slips scan karta hai. Har slip amount ko text mein deti hai. Kuch text sahi amounts hain aur kuch kachra. Bank ko sahi wale paise mein chahiye, **bilkul exact**, chahe amount mein 25 digits hon.

**`toPaise(text)` likho.** Ye `bigint` (paise mein amount) return karta hai, ya `null` jab text valid amount na ho.

Text tab valid hai jab dono siron ke spaces hatane ke baad wo ye ho:

- optional `-`,
- phir ek ya zyada digits,
- phir, optional, point aur uske baad **ek ya do** digits.

Aur kuch allowed nahi. To `12`, `-0.5`, `007.40` valid hain. `""`, `"   "`, `+5`, `.5`, `5.`, `1e3`, `0x1A`, `Infinity`, `12abc`, `1,000` aur `1.234` valid nahi.

`12.5` matlab 12 rupaye 50 paise, to ye `1250n` deta hai.

Function ke aas paas ka program har result (ya `INVALID`) print karta hai aur phir valid walon ka total.
