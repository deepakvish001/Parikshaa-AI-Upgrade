You are given the opening times of `n` food stalls and `q` moments. **For every moment `p`, print how many stalls are open at that moment** (`0` if none).

Stall `i` is **open** from moment `l` until moment `r`: it is open at moment `l` and closed at moment `r`. So it is open at `p` exactly when `l ≤ p < r`. Moments are counted in seconds.

A stall that closes at moment `50` is not open at moment `50`, even if another stall opens then. Two stalls may have exactly the same times.

Write the function `stallsOpen(stalls, moments)` (in Python and C: `stalls_open`) that returns all the answers in the order of the moments. Checking every stall for every moment is too slow.
