A driving school works in a town with `n` junctions. From junction `i` to junction `j` there is a one-way **ground road** (`G`), or a one-way **flyover** (`F`), or nothing (`.`). There is never more than one of them.

A learner may drive any roads one after another, and may come back to a junction as often as needed. There is one rule: **a learner never drives two flyovers in a row.** Between two flyovers there must be at least one ground road. The first and the last road may be of any kind.

Take two different junctions `s` and `t`. An allowed trip starts at `s` and ends at `t`. The **trip length** from `s` to `t` is the smallest number of roads in such a trip.

**Find the sum of all trip lengths over the ordered pairs `(s, t)` that have an allowed trip, and the number of ordered pairs that have none.** Pairs with `s = t` do not count in either number.

Write the function `learnerTrips(n, road)` (in Python and C: `learner_trips`) that returns the two numbers.
