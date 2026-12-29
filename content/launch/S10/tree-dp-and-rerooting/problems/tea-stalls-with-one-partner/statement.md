`n` villages are joined by `n - 1` ropeways, so you can ride from any village to any other. A stall may be opened in some villages. A stall in village `i` earns `w[i]` rupees a day.

Two villages joined directly by one ropeway are **neighbours**. **Every village that has a stall may have at most one neighbouring village with a stall.** Villages without a stall are not limited.

**Find the largest total daily earning, and the smallest number of stalls that reaches it.**

Write the function `bestStalls(n, w, u, v)` (in Python and C: `best_stalls`) that returns the earning and the number of stalls.
