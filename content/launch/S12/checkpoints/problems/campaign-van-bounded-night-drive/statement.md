An election campaign lasts `n` days. The van moves on a straight highway, where a place is an integer: its kilometre mark, which may be negative. On each day the van stands at one integer place.

On day `i` a rally is held at place `a[i]`. If the van stands at place `x`, the party loses `w[i] · |x - a[i]|` supporters.

The van may start anywhere on day 1. During the night before day `i` (for `i ≥ 2`), the driver changes the place by an amount from `lo[i]` to `hi[i]`: that is, `lo[i] ≤ x[i] - x[i-1] ≤ hi[i]`. A negative amount is a drive towards smaller marks. If `lo[i] > 0`, the van **must** move forward that night.

**Find the smallest total number of supporters lost over all `n` days.**

Write the function `leastLoss(n, a, w, lo, hi)` (in Python and C: `least_loss`) that returns it.
