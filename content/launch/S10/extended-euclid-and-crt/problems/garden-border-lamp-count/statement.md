Count the ways to build a border of exactly `c` cm from two stone lengths, with a rule on the number of stones.

- Stones have length `a` cm or `b` cm. They are not cut, and both are unlimited.
- A lamp goes after every group of `m` stones, and `r` stones must be left over. So the **total number of stones** leaves remainder `r` when divided by `m`.
- Borders differ if they use a different number of `a` or `b` stones; order does not matter.

**Count the pairs `(x, y)` with `x ≥ 0`, `y ≥ 0`, `a·x + b·y = c` and `(x + y) mod m = r`.**

Write the function `borderWays(a, b, c, m, r)` (in Python and C: `border_ways`). There are several independent cases.
