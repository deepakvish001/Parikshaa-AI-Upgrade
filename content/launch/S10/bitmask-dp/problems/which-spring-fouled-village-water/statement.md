Find the least money that always suffices to name the one dirty spring.

- There are `n` springs, numbered `1` to `n`. **Exactly one** is dirty.
- There are `m` tests. A test mixes water from a fixed group and says **yes** if the dirty spring is in it, else **no**.
- A yes costs `a` rupees and a no costs `b` rupees; these differ between tests.
- Tests are run one at a time, and the next may depend on earlier answers. Any test may be run at any step.

**Find the smallest amount that is always enough**, whichever spring is dirty (make the most expensive case as cheap as possible). If no plan can always name the spring, print `-1`.

Write the function `cheapestSearch(n, tests)` (in Python and C: `cheapest_search`). Each test is given by `a`, `b` and a bit mask whose bit `i - 1` is set if spring `i` is in its group.
