You are given mast heights `h[1], ..., h[n]`. A stretch of consecutive masts `l..r` (`l ≤ r`) is **bookended** when `h[l] = h[r] = max(h[l..r])`: both ends are the tallest. Masts in between may be as tall as the ends, but not taller.

**Print the number of bookended stretches.** A single mast counts.

Write the function `bookendStretches(h)` (in Python and C: `bookend_stretches`). Checking every stretch is too slow for `10^5` masts: use a stack. The count can reach `5000050000`, so use 64-bit integers.
