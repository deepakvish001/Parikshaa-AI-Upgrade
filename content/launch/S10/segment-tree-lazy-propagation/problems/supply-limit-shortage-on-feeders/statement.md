Under range changes of the supply limit, report the total shortage of a range of feeders.

`n` feeders stand in a row, and feeder `i` has a fixed demand `demand[i]`. A feeder with limit `v` is **short** by `demand[i] - v` if its demand is more than `v`, and by `0` otherwise. At the start no feeder has a limit.

There are `q` operations, in order:

- `1 l r v`: every feeder from `l` to `r` now has limit `v`. It replaces the old one, and may be higher or lower.
- `2 l r`: report the total shortage of feeders `l` to `r`.

**Answer every operation of type 2.** The demands never change.

Write the function `shortage(n, demand, ops)` that returns the answers in order. Each operation is a list `[type, l, r, v]`, with `v = 0` for type 2.
