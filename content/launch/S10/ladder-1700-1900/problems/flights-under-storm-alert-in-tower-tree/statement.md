Control towers form a tree. Tower `1` is the head office, and every other tower `i` reports to tower `boss[i]`. Tower `i` is handling `flights[i]` flights.

A **storm alert** can be switched on at any tower. An alert at tower `v` covers `v` and every tower below it in the tree. A tower covered by several alerts is still counted once.

Events happen one after another:

- `1 v`: the alert at tower `v` is switched on if it was off, and off if it was on.
- `2 v x`: tower `v` now handles `x` flights.

**After each event, find the total number of flights handled by covered towers.**

Write the function `alertedFlights(n, boss, flights, events)` (in Python and C: `alerted_flights`) that returns one number for each event.
