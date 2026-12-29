**Find the largest total gain of the stalls sent, when every rule holds.** There are `n` offices in a tree. Office `1` is the head office; every other office `v` has a parent `p_v < v`. The **area** of an office is itself and all offices below it.

- Each office sends **one** stall or none. Office `v`'s stall gains `g_v` thousand rupees, possibly negative.
- There are `m` rules. Rule `(v, lo, hi)`: the number of stalls from the area of `v` must be at least `lo` and at most `hi`. An office has at most one rule.

If no choice obeys all rules, say so.

Write `bestStalls(n, parent, gain, lo, hi)` (in Python and C: `best_stalls`) that returns the largest total, or the constant `NO_PLAN` when there is no allowed choice. An office without a rule has `lo = 0` and `hi = n`.
