**Find the smallest number of hauls that keeps a crawler dry at every minute from `1` to `t`, or `-1`.** A well has levels `1` to `m`. At minute `0` the crawler is on `start`. At minute `i` jets hit some known levels, where it must not be then; otherwise they are safe.

Between neighbouring minutes (also `0` and `1`) exactly one happens:

- it stays or climbs one level up or down, free, staying within `1` to `m`;
- a crane pulls it to any level: one **haul**.

Only the level at each whole minute matters.

Write `fewestHauls(m, start, jets)` (in Python and C: `fewest_hauls`), where `jets[i]` lists the hit levels of a minute in increasing order.
