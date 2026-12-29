**`q` plans `(l, r, x)` me se har ek ke liye aakhri crate ke baad tilt ki sabse chhoti absolute value batao, ya `-1`.** Tilt = left cage weight minus right cage weight. Tilt `k` se upar ya `-k` se neeche jaaye to beam toot jaata hai.

`n` crates ek line me hain, crate `i` ka weight `w[i]`. Plan tilt `x` se shuru karke crates `l, l+1, ..., r` isi order me load karta hai. Har ek left ya right cage me, jaisa tum chuno; koi chhoda ya nikala nahi jaata. Har crate ke baad tilt `-k` aur `k` ke beech.

Kuch bhi karo beam toote hi to `-1`. Plans independent hain.

`smallestTilt(n, k, w, plans)` likho (Python aur C me: `smallest_tilt`) jo order me jawab lautaye.
