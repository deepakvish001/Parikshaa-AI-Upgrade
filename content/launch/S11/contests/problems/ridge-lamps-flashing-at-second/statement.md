Time is counted in whole seconds from `0`. A lamp has a period `p` and an offset `r` with `0 ≤ r < p`: it flashes at seconds `r`, `r + p`, `r + 2p` and so on. There are `q` events in order:

- `1 p r`: a new lamp is switched on. Lamps get the numbers 1, 2, 3, … in the order they are switched on.
- `2 i 0`: lamp `i` is switched off for ever. It is on at this moment.
- `3 t 0`: **how many lamps that are on now flash at second `t`?**

The second `t` has nothing to do with the order of the events: a question may ask about any second.

Write the function `countFlashes(events)` (in Python and C: `count_flashes`) that returns the answers of the questions.
