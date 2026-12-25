Crates of brinjal stand in one line at the mandi. Crate `i` has grade `a[i]`. A trader wants **exactly `k` crates** for the front of his stall, kept **in the order they stand in the line**.

He cannot lift two crates that are close: the positions of any two chosen crates must differ by **at least `g`**.

Compare two choices by their first grade; if equal, by the second, and so on. The one with the larger grade at the first difference is better.

**Print the grades of the best choice.** If `k` crates cannot be chosen at all, print `-1`.

Write the function `bestRow(k, g, a)` (in Python and C: `best_row`).
