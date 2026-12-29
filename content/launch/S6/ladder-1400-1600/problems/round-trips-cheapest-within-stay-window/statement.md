**Find the prices of the `K` cheapest round trips, from cheapest to costliest.**

- The flight **out** on day `i` costs `a[i]`, and the flight **back** on day `j` costs `b[j]`, over `n` days.
- A round trip is a pair of days `(i, j)` with `lo ≤ j - i ≤ hi`: a stay of at least `lo` and at most `hi` days. Its price is `a[i] + b[j]`.
- Trips with different days are different trips even at the same cost, so a price can appear many times.
- If there are fewer than `K` trips, list them all. If there is none, the answer is just `-1`.

Write `cheapestTrips(K, lo, hi, a, b)` (in Python and C: `cheapest_trips`) that returns the list of prices.
