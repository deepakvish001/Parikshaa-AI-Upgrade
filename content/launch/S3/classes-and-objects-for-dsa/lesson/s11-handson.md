**Task: points by distance from the origin.** Read n (1 ≤ n ≤ 2 · 10^5) and n points `x y` with |x|, |y| ≤ 10^9. Print them, 1 per line, sorted by x² + y², then by x, then by y. Keep repeated points.

For (3, 4), (−1, 0), (0, −5) and (2, 2) the squared distances are 25, 1, 25 and 8, so the order is (−1, 0), (2, 2), (0, −5), (3, 4): the 2 points at 25 tie, and x = 0 beats x = 3.

Use your own `Point` with `dist2()` and `operator<` (C++) or `Comparable<Point>` (Java). The starter reads and prints but does not sort.

2 traps: x² + y² can reach 2 · 10^18, so use 64-bit values (`long long`, `long`); and compare with `Long.compare`, not by subtraction.
