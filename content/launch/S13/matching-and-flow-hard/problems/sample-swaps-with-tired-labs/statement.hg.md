`n` laboratories ek doosre ke crystal samples test karti hain. `m` offers hain. Offer `i` kehta hai: laboratory `u[i]` ek sample laboratory `v[i]` ko bhejti hai, aur sponsor iske `w[i]` rupaye deta hai. Agar `w[i]` negative hai, to utne rupaye ulta laboratories sponsor ko deti hain. Har offer ek baar accept ho sakta hai ya mana kiya ja sakta hai.

Barabari ke liye, har laboratory ko theek utne samples bhejne hain jitne use milte hain.

Samples sambhalne se laboratory thakti hai, aur kharch tezi se badhta hai. Jo laboratory `j`, `x` samples bhejti hai aur `x` samples paati hai, uska sambhalne ka kharch `h[j] · x · x` rupaye hai.

Profit accepted offers ke `w` ka sum hai, minus saari laboratories ka sambhalne ka kharch.

**Chuno ki kaunse offers accept karne hain, taaki har laboratory barabar rahe aur profit sabse bada ho. Ye sabse bada profit batao.** Koi offer accept na karna bhi chalta hai, aur uska profit `0` hai.

Function `bestSwaps(h, offers)` likho (Python aur C me: `best_swaps`) jo sabse bada profit lautaye.
