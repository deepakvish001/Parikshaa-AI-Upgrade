An airline has `n` airports and `m` one-way flights. Every flight has a net fare, which is negative when the cashback is bigger than the price. The finance team fears a mistake in the table: a **paying loop**, which is a round trip (start at any airport, follow flights, come back to it) whose total net fare is **below zero**.

**Is there a paying loop anywhere in the network?** Print `YES` or `NO`. The loop does not have to pass through airport `1`.

Write the function `hasPayingLoop(n, flights)` (in Python and C: `has_paying_loop`).
