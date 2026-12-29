A road has `n` pieces; riding piece `i` changes a battery by `v[i]` (negative uses charge, positive adds it). **For every event of type 2, find the battery level at the end of the ride.**

The battery stays between `0` and `cap`, checked **after every single piece**: anything above `cap` is lost, and it never goes below `0`.

`q` events happen in order:

- `1 i x`: piece `i` changes; now `v[i] = x`.
- `2 l r s`: a rider starts with `s` units and rides pieces `l, l+1, …, r` in that order.

Write the function `batteryLevels(v, cap, events)` (in Python and C: `battery_levels`) that returns these levels in order.
