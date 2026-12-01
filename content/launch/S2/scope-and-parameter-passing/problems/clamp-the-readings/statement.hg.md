Rakesh Nashik ke paas angooron ka ek cold storage chalata hai. Ek logger baar-baar temperature likhta hai. Logger purana hai, aur kabhi-kabhi koi ajeeb number likh deta hai, bahut garam ya bahut thanda. Rakesh jaanta hai ki kamra sirf `lo` aur `hi` ke beech ho sakta hai, isliye wo list aise saaf karta hai:

- **`lo` se neeche** ki reading `lo` ban jaati hai;
- **`hi` se upar** ki reading `hi` ban jaati hai;
- `lo` se `hi` tak ki reading waisi hi rehti hai.

**Is safai ke baad readings usi kram me print karo.**

Function `clampAll(a, lo, hi)` likho. Ise readings ka array `a` aur dono seemayein milti hain, aur ye kuch return nahi karta. Ise **caller ka array apni jagah par (in place) badalna hai**. Baaki program input padhta hai, `clampAll(a, lo, hi)` ko ek baar bulata hai aur `a` ko ek line me, single spaces ke saath, print karta hai.

Readings aur seemayein negative ho sakti hain. Jo reading theek `lo` ya `hi` ke barabar hai, wo range ke andar hai. `lo` aur `hi` barabar ho sakte hain; tab har reading wahi value ban jaati hai.
