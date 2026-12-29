**Choose where a van stands on each of `n` days so that the total number of supporters lost is as small as possible. Return that total.**

- The van moves on a straight highway. A place is an integer (its kilometre mark) and may be negative. Each day the van stands at one integer place.
- On day `i` a rally is at place `a[i]`. If the van stands at place `x`, the party loses `w[i] · |x - a[i]|` supporters.
- The van may start anywhere on day 1.
- In the night before day `i` (for `i ≥ 2`), the place changes by an amount from `lo[i]` to `hi[i]`: that is, `lo[i] ≤ x[i] - x[i-1] ≤ hi[i]`.
- A negative amount is a drive towards smaller marks. If `lo[i] > 0`, the van **must** move forward that night.

Write the function `leastLoss(n, a, w, lo, hi)` (in Python and C: `least_loss`) that returns it.
