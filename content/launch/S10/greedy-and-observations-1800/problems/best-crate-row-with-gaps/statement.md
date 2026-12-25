Crates of brinjal stand in one line at the mandi, numbered from `1`. Crate `i` has grade `a[i]` and width `d[i]`. A trader wants **exactly `k` crates** for the front of his stall, kept **in the order they stand in the line**.

A wide crate blocks the places behind it: if he takes crate `i`, the next crate he takes must be at position `i + d[i]` **or later**.

Compare two choices by their first grade; if equal, by the second, and so on. The one with the larger grade at the first difference is better.

**Print the grades of the best choice.** If `k` crates cannot be chosen at all, print `-1`.

Write the function `bestRow(k, a, d)` (in Python and C: `best_row`).
