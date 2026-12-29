**Find the smallest number of flights to go from airport `1` to airport `n` with a total net fare of at most `budget`, using at most `k` flights.**

- There are `n` airports and `m` one-way flights.
- Each flight has a net fare, which may be negative because of cashback.
- You may pass through any airport or use any flight more than once.

If it is not possible with `k` flights or fewer, print `-1`.

Write `fewestFlights(n, flights, budget, k)` (in Python and C: `fewest_flights`).
