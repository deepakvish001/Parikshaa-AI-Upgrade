A mobile company has put up `n` relay masts in a row along the Pune–Nashik highway. A survey team writes down their heights in order: `h[1], ..., h[n]`.

The engineers look at **stretches** of consecutive masts `l..r` (with `l ≤ r`). A stretch is **bookended** when its first mast and its last mast are both the tallest masts of the stretch: `h[l] = h[r] = max(h[l..r])`. Masts in between may be as tall as the two ends, but not taller. Such a stretch can be linked end to end without any mast in between blocking the signal.

**Print the number of bookended stretches.**

A single mast is a bookended stretch: its first and last mast are the same mast. Write the function `bookendStretches(h)` (in Python and C: `bookend_stretches`). Checking every stretch is too slow for `10^5` masts; use a stack. The count can reach `5000050000`, so use 64-bit integers.
