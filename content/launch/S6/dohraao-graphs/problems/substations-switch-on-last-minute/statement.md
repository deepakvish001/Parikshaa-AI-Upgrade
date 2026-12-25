After a blackout, `n` substations must be restarted. Substation `i` needs `t_i` minutes to start. There are `m` feeder rules `u v`: substation `v` can begin starting only after substation `u` is fully on.

A substation begins as soon as all the substations it waits for are on. Any number of substations can be starting at the same time. All work begins at minute `0`.

**Find the minute at which every substation is on.** If the rules go round in a circle, some substation can never start: the answer is `-1`.

Write the function `gridReady(n, t, rules)` (in Python and C: `grid_ready`) that returns that minute.
