An airline shows fares for the next `n` days. The flight **out** on day `i` costs `a[i]`, and the flight **back** on day `j` costs `b[j]`.

A round trip is a pair of days `(i, j)` with a stay of at least `lo` and at most `hi` days: `lo ≤ j - i ≤ hi`. Its price is `a[i] + b[j]`.

A travel portal wants to show the cheapest trips. **Find the prices of the `K` cheapest round trips, from cheapest to costliest.** Two trips with different days are different trips, even when they cost the same, so a price can appear many times. If there are fewer than `K` trips, list them all. If there is none, the answer is just `-1`.

Write the function `cheapestTrips(K, lo, hi, a, b)` (in Python and C: `cheapest_trips`) that returns the list of prices.
