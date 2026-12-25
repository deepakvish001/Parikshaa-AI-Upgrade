A fair has `n` stalls on a big ground. Stall `i` stands at the point `(x, y)`. Two **different** stalls have a lit path between them if the straight distance between them is **at most** `R`. Two stalls may stand on the same point.

A child starts at stall 1 and takes exactly `k` steps. One step goes along one lit path to the other stall. The child may come back and may use a path many times. **For every stall, count the different walks of exactly `k` steps that end there, modulo 1000003.** Two walks are different if their lists of stalls differ.

Write `walk_counts(xy, R, k)`. `xy` is an `n × 2` NumPy integer array. Return an array of `n` counts. With `k = 0` the only walk stays at stall 1.
