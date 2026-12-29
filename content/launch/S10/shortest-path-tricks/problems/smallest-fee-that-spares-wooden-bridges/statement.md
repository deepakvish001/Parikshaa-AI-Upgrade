The same fee `x` (a whole number, `0` or more) is put on every **wooden bridge**. **Find the smallest `x` such that, whichever cheapest route the driver takes from village `1` to village `n`, they cross at most `K` wooden bridges.** If no fee can do this, or village n cannot be reached at all, the answer is `-1`.

- Roads can be used in both directions. Some are wooden bridges, the others are stone roads.
- A route costs the sum of its road lengths plus `x` for each wooden bridge crossed.
- The driver always takes a cheapest route. If several routes are equally cheap, **the driver may take any one of them**.

Write the function `smallestFee(n, roads, limit)` (in Python and C: `smallest_fee`) that returns this fee. Each road is `u, v, len, wood`, where `wood` is `1` for a wooden bridge and `0` for a stone road.
