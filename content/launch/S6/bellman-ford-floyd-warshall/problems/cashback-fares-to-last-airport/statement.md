**Find the smallest total net fare of a trip from airport `1` to airport `n`.**

- There are `n` airports and `m` one-way flights.
- Each flight has a **net fare**: ticket price minus cashback. If the cashback is bigger than the price, the net fare is negative, so the flight pays you.
- No round trip has a total net fare below zero.
- A trip may use any number of flights.

If there is no trip at all, print `unreachable`.

Write `cheapestFare(n, flights)` (in Python and C: `cheapest_fare`).
