`n` jobs ki queue ko dono niyam maanne wale batches me kaatne ke tareeke gino.

Batch padosi jobs ka group hai, har job theek ek batch me, aur order nahi badalta.

- Job `i` batch ki **pehli** ho to batch me **kam se kam** `a[i]` jobs hon.
- Job `i` batch ki **aakhri** ho to batch me **zyada se zyada** `b[i]` jobs hon.

Baaki jobs koi niyam nahi jodti.

**Har batch dono niyam maane aise cut ke tareeke gino**, modulo `1000000007`.

Function `countBatchings(n, a, b)` likho (Python aur C me: `count_batchings`) jo ye ginti lautaye.
