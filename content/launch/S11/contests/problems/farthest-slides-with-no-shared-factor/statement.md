A planetarium has a tray of `n` glass slides in a fixed order. Slide `i` has the number `a[i]` etched on it.

The show must open with one slide and close with a later slide. The two numbers must **share no divisor larger than 1** (their greatest common divisor is `1`). The host wants the two slides **as far apart as possible**.

**Find the largest distance `j - i` over all pairs `i < j` with `gcd(a[i], a[j]) = 1`, and the smallest `i` that reaches this distance.** Positions are counted from `1`.

Write the function `farthestPair(a)` (in Python and C: `farthest_pair`) that returns the distance and `i`.
