Around a mountain observatory there are warning lamps. Time is counted in whole seconds from `0`. A lamp has a period `p` and an offset `r` with `0 ≤ r < p`: it flashes at the seconds `r`, `r + p`, `r + 2p` and so on. You get `q` events in order:

- `1 p r`: a new lamp is switched on. The lamps get the numbers 1, 2, 3, … in the order in which they are switched on.
- `2 i 0`: lamp number `i` is switched off for ever. It is on at this moment.
- `3 t 0`: a question: **how many lamps that are on now flash at second `t`?**

The second `t` of a question has nothing to do with the order of the events: a question may ask about any second.

Write the function `countFlashes(events)` (in Python and C: `count_flashes`) that returns the answers of the questions.
