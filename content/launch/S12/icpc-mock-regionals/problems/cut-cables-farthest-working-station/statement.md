**For each of `q` reports, find the largest distance from station `v` to a station that a robot can still reach.**

- There are `n` stations joined by `n - 1` cables, with exactly one path between any two. Cable `j` has length `len_j`.
- A report says: a robot stands at station `v`, and `k` cables are broken. The robot moves only along cables that are not broken.
- The distance is the total length of the cables on the path.
- Each report is separate: after it, all cables work again.

Write the function `farthestAfterCuts` (in Python and C: `farthest_after_cuts`) that returns the answer of every report.
