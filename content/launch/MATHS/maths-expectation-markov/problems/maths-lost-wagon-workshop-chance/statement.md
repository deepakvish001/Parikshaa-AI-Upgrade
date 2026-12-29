A tree has `n` junctions joined by `n - 1` tracks. Each junction has a type `t`:

- `0`: a plain junction,
- `1`: a **workshop** shed,
- `2`: a **scrap** shed.

A wagon at a plain junction rolls to one of the neighbouring junctions, each with the same chance. At a shed (type `1` or `2`) it stops for ever. A shed can have several tracks, and there is at least one shed.

**For every junction `v`, find the probability that a wagon starting at `v` ends in a workshop.** A probability is a fraction `a/b`; give `a * b^(-1)` modulo `998244353`, where `b^(-1)` gives `1` when multiplied by `b`.

Write the function `workshopChance(n, t, parent)` (in Python and C: `workshop_chance`) that returns the `n` values for junctions `1..n`.
