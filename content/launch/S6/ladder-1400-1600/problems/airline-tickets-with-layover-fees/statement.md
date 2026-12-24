An airline flies `m` **one-way** flights between `n` airports. Flight `u v p` goes from airport `u` to airport `v` for `p` rupees.

If your trip takes more than one flight, you change planes at every airport in the middle. Changing planes at airport `i` costs a **layover fee** `f[i]`. You pay no fee at the airport where you start, and none at the airport where your trip ends.

**You start at airport `1`. For every airport `v`, find the smallest total cost of a trip that ends at `v`.** The cost of airport `1` is `0`. If `v` cannot be reached, its answer is `-1`.

Write the function `cheapestFares(n, fee, flights)` (in Python and C: `cheapest_fares`) that returns the `n` answers.
