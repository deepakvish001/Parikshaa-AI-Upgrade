A hill district has `n` villages joined by `n - 1` ropeways, so you can ride from any village to any other. The district may open a tea stall in some villages. A stall in village `i` earns `w[i]` rupees a day.

Two villages joined directly by one ropeway are **neighbours**. A stall can share customers with one neighbour, but not with two: **every village that has a stall may have at most one neighbouring village with a stall.** Villages without a stall are not limited.

**Find the largest total daily earning, and the smallest number of stalls that reaches it.**

Write the function `bestStalls(n, w, u, v)` (in Python and C: `best_stalls`) that returns the earning and the number of stalls.
