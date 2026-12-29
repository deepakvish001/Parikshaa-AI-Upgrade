Count the ways to put all umbrellas on shelves.

- There are `m` empty shelves, numbered `1` to `m`, and `n` umbrellas, all different.
- Umbrella's tag has two shelves `a[i]` and `b[i]`; it must go on one of them. They may be the same, giving only one shelf.
- A shelf holds **at most one** umbrella.

**Count the ways to place all `n` umbrellas, modulo `1000000007`.** Two ways differ if some umbrella is on a different shelf.

Write the function `countPlacings(m, a, b)` (in Python and C: `count_placings`) that returns it.
