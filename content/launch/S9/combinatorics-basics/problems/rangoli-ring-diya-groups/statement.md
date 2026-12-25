A round rangoli has `n` places for diyas around its edge, numbered `1` to `n`. Place `n` is next to place `1`. You put exactly `m` diyas, at most one in a place.

A **group** is a longest stretch of neighbouring places that all have a diya.

**Count the sets of places for which there are exactly `b` groups**, modulo `1000000007`. Places keep their numbers, so two sets that are rotations of each other are different.

You get `t` independent questions. Write the function `countRings(n, m, b)` (in Python and C: `count_rings`) that answers one.
