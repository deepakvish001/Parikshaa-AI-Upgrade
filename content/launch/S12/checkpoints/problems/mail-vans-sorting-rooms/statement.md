**Find the earliest minute at which a letter, at post office `S` at minute `T`, can be at office `D`.** Minute `0` is a midnight, and every day has `1440` minutes.

- There are `m` mail vans. A van's route is a list of offices visited in order (an office may appear more than once).
- A van makes `r` trips. Trip `j` (`j = 0, 1, ..., r − 1`) leaves the first office of the route at minute `f + j·p`.
- Each drive between stops takes a given number of minutes. The van does not wait at any stop. A trip ends at the last office of its route.
- To board a van at an office, the letter must first be **sorted** there, also at office `S`.
- Sorting at office `v` needs `s` minutes of work. Its room works only when `o ≤ x mod 1440 < c` for minute `x`. Work stops outside and goes on the next day.
- With `s = 0` the letter is ready at once, even when the room is closed.
- The sorted letter can board any trip that leaves that office **at or after** the minute sorting ends.
- A letter that **stays on the same trip** through an office needs no sorting there.
- It can get off at any stop. To continue on another trip (even of the same van) it must be sorted again.
- Office `D` needs no sorting: the letter has arrived as soon as a trip brings it there.

Write the function `earliestArrival` (in Python and C: `earliest_arrival`).
