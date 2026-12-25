Water is entering a hospital, and `p` patients must be moved to a safe hospital. There are `n` ambulances but only `m` drivers.

Ambulance `i` carries at most `c_i` patients in one trip, and one trip takes `t_i` minutes: going, loading and coming back. The patients of a trip are safe only when the trip ends. An ambulance can make any number of trips, one after another, starting at minute `0`.

Before the start, each driver takes one ambulance and keeps it till the end. No two drivers share an ambulance.

**Find the smallest number of minutes after which all `p` patients can be safe.**

Write the function `fewestMinutes(m, p, c, t)` (in Python and C: `fewest_minutes`) that returns it.
