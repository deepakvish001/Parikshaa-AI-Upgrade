The milk van of a hill district goes from village `1` to village `n`. Roads can be used in both directions. Some roads are old **wooden bridges**, the others are stone roads.

The panchayat will put the same fee `x` (a whole number, `0` or more) on every wooden bridge. For the driver, a route then costs the sum of its road lengths plus `x` for each wooden bridge crossed. The driver always takes a cheapest route. If several routes are equally cheap, **he may take any one of them**.

**Find the smallest fee `x` such that, whichever cheapest route he takes, he crosses at most `K` wooden bridges.** If no fee can do this, or village n cannot be reached at all, the answer is `-1`.

Write the function `smallestFee(n, roads, limit)` (in Python and C: `smallest_fee`) that returns this fee. Each road is `u, v, len, wood`, where `wood` is `1` for a wooden bridge and `0` for a stone road.
