A union of spice growers in Kerala has `n` offices. Office `1` is the head office. Every other office `v` works under a parent office `p_v`, and `p_v < v`. The **area** of an office is the office itself and all offices below it, at any depth.

A fair is coming. Each office can send **one** stall or none. The stall of office `v` brings a gain of `g_v` thousand rupees. The gain can be negative: such a stall costs more than it earns.

The union has made `m` rules. A rule `(v, lo, hi)` says that the number of stalls sent from the area of office `v` must be at least `lo` and at most `hi`. An office has at most one rule.

**Find the largest total gain of the sent stalls when all rules hold.** If no choice obeys all rules, say so.

Write the function `bestStalls(n, parent, gain, lo, hi)` (in Python and C: `best_stalls`) that returns the largest total, or the constant `NO_PLAN` when there is no allowed choice. An office without a rule has `lo = 0` and `hi = n`.
