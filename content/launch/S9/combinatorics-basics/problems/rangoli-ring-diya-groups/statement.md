**Count the sets of exactly `m` places, on a circle of `n`, for which there are exactly `b` groups, modulo `1000000007`.**

- The places are numbered `1` to `n`, and place `n` is next to place `1`. Each place takes at most one diya.
- A **group** is a longest stretch of neighbouring places that all have a diya.
- Places keep their numbers, so two sets that are rotations of each other are different.

You get `t` independent questions. Write the function `countRings(n, m, b)` (in Python and C: `count_rings`) that answers one.
