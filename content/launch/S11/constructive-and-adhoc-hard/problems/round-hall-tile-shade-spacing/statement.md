Give every place of a ring a different shade so that close places have far-apart shades, or say that it cannot be done.

- The ring has `n` places; shades are `1, 2, ..., n`, each used once.
- The **distance** between two places is the number of steps along the ring, the shorter way. Places `1` and `n` are at distance 1.
- **If two places are at a distance less than `a`, their shades must differ by at least `b`.**

Any valid ring is accepted.

Write the function `shadeRing(n, a, b)` (in Python and C: `shade_ring`). **Return the shades of places `1` to `n`, or an empty list (in C: `NULL`) if no ring is valid.**
