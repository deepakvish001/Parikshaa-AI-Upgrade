A workshop has `n` charging stations joined by `n - 1` cables, so that there is exactly one path between any two stations. Cable `j` has length `len_j`.

You are given `q` separate reports. A report says: a robot stands at station `v`, and `k` cables are broken. The robot can move only along cables that are not broken. **What is the largest distance from `v` to a station that the robot can still reach?**

The distance is the total length of the cables on the path. Each report is separate: after it, all cables work again.

Write the function `farthestAfterCuts` (in Python and C: `farthest_after_cuts`) that returns the answer of every report.
