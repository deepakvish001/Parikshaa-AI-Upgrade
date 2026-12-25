A bicycle showroom has a ring of `n` lamps, numbered `0` to `n-1`. Button `i` (also `0` to `n-1`) flips the `k` lamps `i, i+1, ..., i+k-1`, where the numbers wrap around the ring: after lamp `n-1` comes lamp `0`. A flipped lamp that was on goes off, and one that was off goes on.

You are given which lamps are on now. **Find the smallest number of button presses that switches every lamp off.** If it cannot be done, the answer is `-1`.

Write the function `fewestPresses(n, k, s)` (in Python and C: `fewest_presses`), where `s[i]` is `1` if lamp `i` is on.
