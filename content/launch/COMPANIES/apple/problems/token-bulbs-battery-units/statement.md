A number is shown in binary on `B` bulbs; find the battery used while it counts up. Bulb `0` is the lowest bit and bulb `B-1` the highest. A bulb is on when its bit is `1`.

The number goes up by exactly `1` at a time. After `2^B - 1` comes `0` again. Every time a bulb **changes** (off to on, or on to off), it uses battery: bulb `i` uses `cost[i]` units per change.

You get `q` separate shifts. A shift starts with the board already showing `a`, and then the number goes up `t` times.

**For every shift, find the total battery units used.** Showing `a` at the start costs nothing.

Write the function `bulbUnits(cost, a, t)` (in Python and C: `bulb_units`) that answers one shift.
