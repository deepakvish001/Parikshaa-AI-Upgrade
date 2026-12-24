An electricity grid has `n` substations and `m` one-way lines. Power starts at substation `1`, the plant, and the hospital hangs on substation `n`. A line `u v` carries power from `u` to `v` only. The grid was built so that power can never come back to a substation it has left.

A substation other than `1` and `n` is **critical** if every route from `1` to `n` passes through it, so that its failure alone cuts off the hospital.

**Find all critical substations, listed in the order power passes through them.** If there is no route from `1` to `n` at all, return -1.

Write the function `mustPass(n, lines)` (in Python and C: `must_pass`).
