Find the floor from which a tower of powers of `a` always gives the same value modulo `m`.

- Floor `1` has the number `a`. Every higher floor has `a` raised to the number of the floor below: floor `2` has `a^a`, floor `3` has `a^(a^a)`, and so on, without end.
- Each floor has a dial with marks `0` to `m - 1`, pointing at the floor's number modulo `m`.
- From some floor upwards, all dials point at the same mark.

**Find the lowest floor `H` such that every floor from `H` upwards points at the same mark, and that mark.**

Write the function `steadyFloor(a, m)` (in Python and C: `steady_floor`) that returns `H` and the mark. It is called once for each tower.
