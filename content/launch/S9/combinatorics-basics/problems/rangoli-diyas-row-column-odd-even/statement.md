**After each new holder, count the ways to light diyas in the holders fixed so far so that every row and every column gets its required parity, modulo `1000000007`.**

- A grid has `h` rows and `w` columns. Holders are fixed in its cells **one at a time**, `k` in all, never two in the same cell. A holder is left dark or gets a lit diya.
- Row `i` must end with an **odd** number of lit diyas if `a[i] = 1`, and an **even** number if `a[i] = 0`. `b[j]` is the same for column `j`.
- Zero is even, and a line without holders has zero lit diyas.
- Two ways differ if some holder is lit in one and dark in the other.

Write the function `waysAfterEach(a, b, cells)` (in Python and C: `ways_after_each`) that returns the `k` counts.
