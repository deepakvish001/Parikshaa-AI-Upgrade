At the Navratri night, `n` dancers form a ring. Dancer `i` wears the number `val[i]` and holds the hand of dancer `after[i]`, the next one clockwise. Going clockwise, the numbers never go down, except at one place where the largest is followed by the smallest (if all numbers are equal, there is no such place).

A new dancer with number `x` wants to join between two neighbours, so that the ring is still in order. The organiser stands at dancer `start`, who can be **any** dancer. If several gaps are good, the new dancer takes the **first good gap** met walking clockwise from `start`; the first gap is the one right after `start`.

**Return the numbers of the new ring, clockwise, beginning with dancer `start`.**

Write the function `joinRing(n, val, after, start, x)` (in Python and C: `join_ring`).
