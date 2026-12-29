Choose exactly `k` crates, in line order, so that their list of grades is as large as possible.

Crates stand in a line, numbered from `1`. Crate `i` has grade `a[i]` and width `d[i]`. The chosen crates stay **in the order they stand in the line**. If crate `i` is taken, the next one taken must be at position `i + d[i]` **or later**.

Compare two choices by their first grade; if equal, by the second, and so on. The one with the larger grade at the first difference is better.

**Print the grades of the best choice.** If `k` crates cannot be chosen at all, print `-1`.

Write the function `bestRow(k, a, d)` (in Python and C: `best_row`).
