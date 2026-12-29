**Offers aise chuno ki har laboratory utne samples bheje jitne paaye, aur profit sabse bada ho.** `n` laboratories aur `m` offers hain. Offer `i`: laboratory `u[i]` ek sample `v[i]` ko bhejti hai, aur sponsor `w[i]` rupaye deta hai. `w[i]` negative ho to laboratories sponsor ko deti hain. Har offer ek baar accept ya reject.

Jo laboratory `j`, `x` samples bhejti aur `x` paati hai, uska handling kharch `h[j] · x · x` rupaye hai.

Profit = accepted offers ke `w` ka sum minus saara handling kharch. Kuch accept na karna bhi chalta hai, profit `0`.

`bestSwaps(h, offers)` likho (Python aur C me: `best_swaps`) jo sabse bada profit lautaye.
