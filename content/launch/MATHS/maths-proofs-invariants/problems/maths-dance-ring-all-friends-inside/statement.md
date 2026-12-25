At the village festival there are `n` people, numbered `1` to `n`, and `m` pairs of friends. **Every person has at least 2 friends.**

They want to make one ring for a dance. A ring is a list of at least 3 different people in which each one is a friend of the next, and the last is a friend of the first. There is one more wish: **at least one person in the ring must have all of his or her friends in the same ring.**

**Find any such ring.** It can be proved that one always exists. The ring does not have to be the largest or the smallest.

Write the function `danceRing(n, pairs)` (in Python and C: `dance_ring`) that returns the people of the ring in order.
