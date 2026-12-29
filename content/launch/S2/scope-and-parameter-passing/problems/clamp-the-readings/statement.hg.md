Tumhe temperature readings ki list aur do bounds `lo` aur `hi` milte hain. Kuch readings bekaar hain, to list ko aise saaf karo:

- **`lo` se neeche** ki reading `lo` ban jaati hai;
- **`hi` se upar** ki reading `hi` ban jaati hai;
- `lo` se `hi` tak ki reading waisi hi rehti hai.

**Is safai ke baad readings usi kram me print karo.**

Function `clampAll(a, lo, hi)` likho. Ise readings ka array `a` aur dono seemayein milti hain, aur ye kuch return nahi karta. Ise **caller ka array apni jagah par (in place) badalna hai**. Baaki program input padhta hai, `clampAll(a, lo, hi)` ko ek baar bulata hai aur `a` ko ek line me, single spaces ke saath, print karta hai.

Readings aur seemayein negative ho sakti hain. Jo reading theek `lo` ya `hi` ke barabar hai, wo range ke andar hai. `lo` aur `hi` barabar ho sakte hain; tab har reading wahi value ban jaati hai.
