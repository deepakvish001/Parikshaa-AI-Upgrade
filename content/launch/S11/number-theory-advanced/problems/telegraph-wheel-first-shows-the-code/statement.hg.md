Ek wheel second `0` par `1` dikhata hai, aur uske paas `k` multipliers `a[0], ..., a[k-1]` ka tape hai, jo kram se lagte hain aur phir shuru se. **Wo pehla second `t ≥ 0` batao jab wheel `b` dikhaye. Agar kabhi na dikhaye to jawab `-1` hai.**

Second `1` me number `a[0]` se guna hota hai, second `2` me `a[1]` se, aur aise hi; `a[k-1]` ke baad phir `a[0]`. Har baar sirf **prime** `p` se bhaag dene ke baad ka remainder rakha jaata hai.

Function `firstSecond(p, k, b, a)` likho (Python aur C me: `first_second`) jo ye second lautaye.
