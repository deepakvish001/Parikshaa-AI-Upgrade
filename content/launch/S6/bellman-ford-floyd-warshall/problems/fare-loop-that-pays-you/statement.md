**Is there a paying loop anywhere in the flight network?** Print `YES` or `NO`.

- There are `n` airports and `m` one-way flights.
- Each flight has a net fare, which is negative when the cashback is bigger than the price.
- A **paying loop** is a round trip (start at any airport, follow flights, come back to it) whose total net fare is **below zero**.
- The loop does not have to pass through airport `1`.

Write `hasPayingLoop(n, flights)` (in Python and C: `has_paying_loop`).
