`n` slides are in a fixed order, and slide `i` has the number `a[i]`. Choose an opening slide and a later closing slide whose numbers **share no divisor larger than 1** (their greatest common divisor is `1`), **as far apart as possible**.

**Find the largest distance `j - i` over all pairs `i < j` with `gcd(a[i], a[j]) = 1`, and the smallest `i` that reaches this distance.** Positions are counted from `1`.

Write the function `farthestPair(a)` (in Python and C: `farthest_pair`) that returns the distance and `i`.
