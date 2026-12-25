A letter is at post office `S` at minute `T` and must reach post office `D`. Minute `0` is a midnight, and every day has `1440` minutes.

There are `m` mail vans. A van has a route: a list of offices that it visits in order (an office may appear more than once). It makes `r` trips. Trip number `j` (`j = 0, 1, ..., r − 1`) leaves the first office of the route at minute `f + j·p`. The drive from each stop to the next takes a given number of minutes, and the van does not wait at any stop. A trip ends at the last office of its route.

**The rules for the letter:**
- To be put on a van at an office, the letter must first be **sorted** there. This is also true at office `S`.
- Sorting at office `v` needs `s` minutes of work. Its sorting room works only from minute `o` to minute `c` of every day: a minute `x` is a working minute if `o ≤ x mod 1440 < c`. Work stops outside and goes on the next day. With `s = 0` the letter is ready at once, even when the room is closed.
- Once sorted, the letter can board any trip that leaves that office **at or after** the minute sorting ends.
- A letter that **stays on the same trip** through an office needs no sorting there.
- It can get off at any stop. To continue on another trip (even of the same van) it must be sorted again. Office `D` needs no sorting: the letter has arrived as soon as a trip brings it there.

**Find the earliest minute at which the letter can be at office `D`.**

Write the function `earliestArrival` (in Python and C: `earliest_arrival`).
