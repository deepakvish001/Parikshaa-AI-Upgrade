**Find how many clear pairs there are, and the sum of the codes of all clear pairs.** The pair `x, y` and the pair `y, x` are the same pair and count once.

- There are `n` crossings and `m` two-way roads. Every crossing can be reached from every other one.
- Each road has a number `c`.
- A trip starts with code `0`. On each road it takes, the code changes to `code XOR c`, with the `c` of that road.
- A trip never visits the same crossing twice.
- A pair of different crossings `x` and `y` is **clear** if every possible trip from `x` to `y` ends with the same code. This shared code is the code of the pair.

Write the function `clearTrips(n, links, c)` (in Python and C: `clear_trips`) that returns the two numbers.
