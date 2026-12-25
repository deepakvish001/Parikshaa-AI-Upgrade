A rangoli is drawn as a grid with `h` rows and `w` columns. Clay holders are fixed in its cells **one at a time**, `k` holders in all, never two in the same cell. A holder may be left dark or get a lit diya.

The elder of the house has a wish for every line. Row `i` must end with an **odd** number of lit diyas if `a[i] = 1`, and an **even** number if `a[i] = 0`. In the same way `b[j]` is the wish for column `j`. Zero is even, and a line without holders has zero lit diyas.

**After each new holder, count the ways to light diyas in the holders fixed so far so that every row and every column gets its wish**, modulo `1000000007`. Two ways differ if some holder is lit in one and dark in the other.

Write the function `waysAfterEach(a, b, cells)` (in Python and C: `ways_after_each`) that returns the `k` counts.
