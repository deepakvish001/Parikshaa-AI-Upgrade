**Find the fewest flights needed to go from city `1` to city `n`.** If the rule makes it impossible, the answer is `-1`.

- There are `n` cities and `m` one-way flights. Flight `u v a` goes from `u` to `v` on airline `a`, which is `1`, `2` or `3`.
- You may **never take more than `k` flights of the same airline in a row**. A flight of another airline ends the run and starts a new one.
- You may pass through a city, or take a flight, more than once.

Write `fewestFlights(n, k, flights)` (in Python and C: `fewest_flights`) that returns the number.
