There are `n` stalls; stall `i` is at the point `(x, y)`. Two **different** stalls have a path between them if their straight distance is **at most** `R`. Two stalls may be on the same point. You start at stall 1 and take exactly `k` steps, each along one path; you may come back and reuse a path.

**For every stall, count the different walks of exactly `k` steps that end there, modulo 1000003.** Two walks are different if their lists of stalls differ.

Write `walk_counts(xy, R, k)`. `xy` is an `n × 2` NumPy integer array. Return an array of `n` counts. With `k = 0` the only walk stays at stall 1.
