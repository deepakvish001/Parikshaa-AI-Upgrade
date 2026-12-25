A delivery company sends a van from city `1` to city `n`. There are `m` two-way roads, and road `j` joins `u[j]` and `v[j]` with a toll of `w[j]` rupees.

The company has a trip pass: on one trip you pay **only the `K` highest tolls** of the roads you drive. All other roads of the trip are free. If the trip uses `K` roads or fewer, you pay all of them. A road driven twice counts twice.

**Find the smallest amount for a trip from city `1` to city `n`, or `-1` if city `n` cannot be reached.**

Write the function `cheapestTrip(n, m, K, u, v, w)` (in Python and C: `cheapest_trip`) that returns this amount.
