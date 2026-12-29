Count the pairs of scouts who have nothing in common.

- There are `n` scouts.
- Scout `i` belongs to patrol `p`, sleeps in tent `t` and comes from school `s`.
- A pair can stand night watch only if the two are from **different patrols, different tents and different schools**, all three at once.

**Count the unordered pairs of scouts that can stand watch together.**

Write the function `watchPairs(n, p, t, s)` (in Python and C: `watch_pairs`) that returns this count.
