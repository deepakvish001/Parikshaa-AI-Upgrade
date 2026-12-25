A delivery scooter runs on a road made of `n` pieces in a line. Riding piece `i` changes the battery by `v[i]`: a negative value is used up on a climb, a positive value is charged back on a slope.

The battery holds between `0` and `cap` units, checked **after every single piece**. If it would go above `cap`, the extra is lost and it stays at `cap`. If it would go below `0`, the rider pushes the scooter and it stays at `0`.

`q` things happen one after another:

- `1 i x`: road work changes piece `i`, and now `v[i] = x`.
- `2 l r s`: a rider starts with `s` units and rides pieces `l, l+1, …, r` in that order.

**For every event of type 2, find the battery level at the end of the ride.**

Write the function `batteryLevels(v, cap, events)` (in Python and C: `battery_levels`) that returns these levels in order.
