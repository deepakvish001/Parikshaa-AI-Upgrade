**Find the smallest total money the company must spend on all `q` trips.**

- `n` towns are joined by `n - 1` highways, with exactly one way between any two towns.
- Trip `j` goes from town `u` to town `v` along that way.
- For every highway the company uses one of two plans:
  - **pay the toll** `t` each time a trip uses it, or
  - **buy a pass** for price `s`, once. Then every trip uses it for free.
- It may buy **at most `k` passes** in all.

Write `cheapestTolls(n, k, parent, toll, price, trips)` (in Python and C: `cheapest_tolls`) that returns it.
