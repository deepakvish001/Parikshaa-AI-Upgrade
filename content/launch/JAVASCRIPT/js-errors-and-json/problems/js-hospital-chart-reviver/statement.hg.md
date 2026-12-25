Hospital ka ward har patient ka chart JSON ki ek line mein bhejta hai. Program use kare usse pehle kuch values padhte waqt badalni hain.

**Function `readChart(text)` likho** jo `text` parse kare aur ye rules har depth par lagaye:

- string `"NA"` matlab missing: property apne object se hata di jaati hai, aur array ka item hata diya jaata hai taaki array **chhota** ho jaaye;
- agar koi key **`At` par khatam** hoti hai aur uski value `HH:MM` form ki string hai, to value midnight ke baad ke minutes ka number ban jaati hai;
- jis object mein `ward` aur `bed` dono keys hain wo `new Bed(ward, bed)` ban jaata hai.

Baaki saari values waisi hi rehti hain, `0`, `false`, `""` aur `null` bhi. Agar poora text `"NA"` ho to `undefined` return karo. Class `Bed` di hui hai. Program tumhari returned value print karta hai.
