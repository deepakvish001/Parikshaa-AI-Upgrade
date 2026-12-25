A crawler inspects a deep well with levels `1` to `m`. At minute `0` it stands on level `start`. The inspection lasts `t` minutes. At minute `i` (from `1` to `t`) water jets hit some known levels, and at that minute the crawler must not stand on a hit level. At all other times these levels are safe.

Between two neighbouring minutes, so also between minute `0` and minute `1`, exactly one of these happens:

- The crawler stays, or climbs one level up or down. This is free. It never leaves the levels `1` to `m`.
- The crane pulls it by a rope to any level of the well. This is one **haul**.

Only the level at each whole minute matters. What lies on the way does not.

**Find the smallest number of hauls that keeps the crawler dry at every minute from `1` to `t`.** If no plan keeps it dry, the answer is `-1`.

Write the function `fewestHauls(m, start, jets)` (in Python and C: `fewest_hauls`), where `jets[i]` lists the hit levels of a minute in increasing order.
