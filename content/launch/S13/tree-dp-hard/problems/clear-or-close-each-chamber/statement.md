For every chamber `i` of a mine tree, find the most coal you can get when `i` must be cleared, and when `i` may not be cleared.

- There are `n` chambers. The lift goes only to chamber `1`. For `i = 2, ..., n`, chamber `i` lies behind chamber `p_i`.
- Clearing chamber `i` takes `c_i` days and gives `a_i` tonnes of coal.
- A chamber can be cleared only if it is chamber `1`, or the chamber `p_i` in front of it is also cleared.
- The team works in one chamber at a time and has `D` days in all. It need not use all of them.

For each chamber `i`, asked separately:

- **With `i`:** the most coal if chamber `i` must be cleared. If that is not possible in `D` days, the answer is `-1`.
- **Without `i`:** the most coal if chamber `i` may not be cleared.

**Return both numbers for every chamber.**

Write `withAndWithout(n, D, up, days, coal)` (in Python and C: `with_and_without`) that gives the `n` pairs.
