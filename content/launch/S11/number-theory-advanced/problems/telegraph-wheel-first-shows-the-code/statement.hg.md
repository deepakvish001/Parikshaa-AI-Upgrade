Ek telegraph office apne messages ek code wheel se surakshit rakhta hai. Wheel ek number dikhata hai, aur second `0` par `1` dikhata hai. Uske paas ek punched tape hai jis par `k` multipliers `a[0], ..., a[k-1]` hain, jo kram se lagte hain aur phir shuru se. Second `1` me number `a[0]` se guna hota hai, second `2` me `a[1]` se, aur aise hi; `a[k-1]` ke baad phir `a[0]`. Har baar sirf **prime** `p` se bhaag dene ke baad ka remainder rakha jaata hai.

**Wo pehla second `t ≥ 0` batao jab wheel `b` dikhaye. Agar kabhi na dikhaye to jawab `-1` hai.**

Function `firstSecond(p, k, b, a)` likho (Python aur C me: `first_second`) jo ye second lautaye.
