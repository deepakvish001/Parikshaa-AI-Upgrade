There are `n` people, numbered `1` to `n`, and `m` pairs of friends. **Every person has at least 2 friends.**

**Find any ring of friends in which at least one person has all of their friends in the same ring.**

- A ring is a list of at least 3 different people in which each one is a friend of the next, and the last is a friend of the first.
- One always exists. It does not have to be the largest or the smallest.

Write the function `danceRing(n, pairs)` (in Python and C: `dance_ring`) that returns the people of the ring in order.
