`n` towns are joined by `n - 1` highways, with exactly one way between any two towns. A truck company has `q` trips planned. Trip `j` goes from town `u` to town `v` along the only way.

The company may buy **at most `k` passes** in all. For every highway it uses one of two plans:

- **pay the toll** `t` each time a trip uses the highway, or
- **buy a pass** for that highway for price `s`, once. Then every trip uses it for free. This uses up one of the `k` passes.

**Find the smallest total money the company must spend on all `q` trips.**

Write the function `cheapestTolls(n, k, parent, toll, price, trips)` (in Python and C: `cheapest_tolls`) that returns it.
