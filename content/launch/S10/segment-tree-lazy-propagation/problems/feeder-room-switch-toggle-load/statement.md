A substation has `n` feeders in a row. Feeder `i` draws `load[i]` kW when its switch is ON and nothing when it is OFF. The operator works through `q` entries of the log book:

- `1 l r`: he presses every switch from `l` to `r` once. An ON switch becomes OFF, and an OFF switch becomes ON.
- `2 l r`: he asks for the total load drawn right now by feeders `l` to `r`.

**Answer every question of type 2.**

Write the function `feederLoad(n, load, on, ops)` (in Python and C: `feeder_load`) that returns the answers in order.
