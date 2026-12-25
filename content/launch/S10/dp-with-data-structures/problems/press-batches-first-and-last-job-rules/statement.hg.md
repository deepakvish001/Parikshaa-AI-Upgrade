Ek printing press ki queue me `n` jobs hain. Maalik queue ko **batches** me kaatta hai. Batch padosi jobs ka group hai, aur har job theek ek batch me jaata hai. Order nahi badalta.

- Batch ka **pehla** job plates set karta hai. Agar wo job `i` hai, to batch me **kam se kam** `a[i]` jobs hone chahiye.
- Batch ka **aakhri** job drying rack bharta hai. Agar wo job `i` hai, to batch me **zyada se zyada** `b[i]` jobs ho sakte hain.

Batch ke baaki jobs koi rule nahi lagate.

**Queue ko kaatne ke kitne tarike hain jisme har batch dono rules maane, ye gino.** Ginti ko `1000000007` se modulo karke print karo.

Function `countBatchings(n, a, b)` likho (Python aur C me: `count_batchings`) jo ye ginti lautaye.
