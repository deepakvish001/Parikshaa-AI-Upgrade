`k` padosi gharon ka wo block dhundo jisme out-of-order pairs sabse kam hon.

- `n` gharon ki readings `r[1], ..., r[n]` hain.
- Block me pair **out of order** hai agar pehle wale ghar ki reading baad wale se strictly badi ho.

**Sabse kam aise pairs wala `k` gharon ka block batao.** Tie ho to jo pehle shuru hota hai wo lo.

Function `calmestBlock(n, k, readings)` likho (Python aur C me: `calmest_block`) jo block ke pehle ghar ka number aur uski pairs ki ginti lautaye.
