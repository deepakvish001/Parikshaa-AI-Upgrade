There are `n` files. File `i` needs `t[i]` minutes of work, is due at minute `d[i]` and has fine rate `w[i]`. Work starts at minute `0`, one file at a time. If file `i` finishes at minute `f`, its fine is `w[i] · max(0, f − d[i])`.

You may **waive** at most `k` files. A waived file takes no time and has no fine. The others may be done in any order.

**Make the largest single fine as small as possible, and print it** (not the total). If every remaining file can be on time, the answer is `0`.

Write the function `smallestWorstFine(k, t, d, w)` (in Python and C: `smallest_worst_fine`).
