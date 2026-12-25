Ek stage crew kapde ke squares se bana backdrop dye karta hai, jisme `h` rows aur `w` columns hain. `k` dyes hain, aur har square ko theek ek dye milta hai. Koi dye kitni bhi baar lag sakta hai, ya bilkul nahi.

Designer ke do rules hain:

1. Jin do squares ki side common hai, unke dyes **alag** hone chahiye.
2. Squares ke har `2 × 2` block me **zyada se zyada teen** alag dyes dikh sakte hain.

**Dono rules maanne wale backdrops gino**, modulo `1000000007`. Do backdrops alag hain agar kisi square ka dye alag ho. Kapda ghumane se do backdrops same nahi ban jaate.

Function `paintBackdrops(h, w, k)` likho (Python aur C me: `paint_backdrops`) jo ye ginti lautaye.
