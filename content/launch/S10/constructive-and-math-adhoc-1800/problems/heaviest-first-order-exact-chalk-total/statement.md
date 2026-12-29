Find the lexicographically largest order of stones whose chalked numbers add to exactly `total`.

- Stones of `1, 2, ..., n` kilos, one each, are put on a pan one at a time.
- After each, the number chalked is the largest `x` such that stones `1, 2, ..., x` are **all** on the pan; `0` if the 1 kilo stone is not there.
- The `n` chalked numbers must add to exactly `total`.

**Return the lexicographically largest such order** (compare the first stone, then the second, and so on; heavier wins). If none works, return only `-1`.

Write the function `heaviestOrder(n, total)` (in Python and C: `heaviest_order`).
