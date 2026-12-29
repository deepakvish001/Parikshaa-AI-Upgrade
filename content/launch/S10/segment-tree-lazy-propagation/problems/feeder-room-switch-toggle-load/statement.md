Under range toggles, report the total load of the switched-on feeders in a range.

`n` feeders stand in a row. Feeder `i` draws `load[i]` kW when its switch is ON and nothing when OFF. There are `q` entries:

- `1 l r`: every switch from `l` to `r` is pressed once. ON becomes OFF, and OFF becomes ON.
- `2 l r`: find the total load drawn right now by feeders `l` to `r`.

**Answer every question of type 2.**

Write the function `feederLoad(n, load, on, ops)` (in Python and C: `feeder_load`) that returns the answers in order.
