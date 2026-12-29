**Find the sum of all trip lengths over ordered pairs `(s, t)` with an allowed trip, and the number of ordered pairs with none.** A town has `n` junctions. From `i` to `j` there is a one-way **ground road** (`G`), a one-way **flyover** (`F`), or nothing (`.`).

A trip may repeat junctions, but **never drives two flyovers in a row**. The first and last road may be of any kind.

The **trip length** from `s` to `t` (different junctions) is the fewest roads in an allowed trip. Pairs with `s = t` are not counted.

Write `learnerTrips(n, road)` (in Python and C: `learner_trips`) that returns the two numbers.
