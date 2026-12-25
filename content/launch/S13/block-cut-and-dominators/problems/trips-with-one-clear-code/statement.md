A city has `n` crossings and `m` two-way roads. Every crossing can be reached from every other one. Each road has a camera with a number `c`.

A car starts a trip with code `0`. On each road it takes, its code changes to `code XOR c`, with the `c` of that road. A car never visits the same crossing twice in one trip.

A pair of different crossings `x` and `y` is **clear** if every possible trip from `x` to `y` ends with the same code. This shared code is the code of the pair.

**Find how many clear pairs there are, and the sum of the codes of all clear pairs.** The pair `x, y` and the pair `y, x` are the same pair and count once.

Write the function `clearTrips(n, links, c)` (in Python and C: `clear_trips`) that returns the two numbers.
