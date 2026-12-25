A clearing desk has `n` files. File `i` needs `t[i]` minutes of work, is due at minute `d[i]` and has a fine rate `w[i]`. The desk starts at minute `0` and handles one file at a time. If file `i` is finished at minute `f`, its fine is `w[i] · max(0, f − d[i])`.

The manager may **waive** at most `k` files. A waived file is removed: it takes no time and has no fine. The other files may be done in any order.

**Make the largest single fine as small as possible, and print it.** It is not the total of the fines. If every remaining file can be on time, the answer is `0`.

Write the function `smallestWorstFine(k, t, d, w)` (in Python and C: `smallest_worst_fine`).
