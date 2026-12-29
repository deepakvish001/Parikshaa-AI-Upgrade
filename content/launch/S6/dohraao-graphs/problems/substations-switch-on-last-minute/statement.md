**Find the minute at which every substation is on.** If the rules go round in a circle, the answer is `-1`.

- There are `n` substations. Substation `i` needs `t_i` minutes to start.
- There are `m` rules `u v`: substation `v` can begin starting only after substation `u` is fully on.
- A substation begins as soon as all those it waits for are on. Any number can be starting at the same time.
- All work begins at minute `0`.

Write `gridReady(n, t, rules)` (in Python and C: `grid_ready`) that returns that minute.
