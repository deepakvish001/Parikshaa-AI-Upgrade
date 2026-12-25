A railway yard has `n` junctions joined by `n - 1` tracks so that every junction can be reached from every other (a tree). Each junction has a type `t`:

- `0`: a plain junction,
- `1`: a **workshop** shed,
- `2`: a **scrap** shed.

A loose wagon stands at a junction. While it is at a plain junction, it rolls to one of the neighbouring junctions, each with the same chance. As soon as it is at a shed (type `1` or `2`), it stops there for ever. A shed can have several tracks.

**For every junction `v`, find the probability that a wagon starting at `v` ends in a workshop.** There is at least one shed.

A probability is a fraction `a/b`. Give `a * b^(-1)` modulo `998244353`, where `b^(-1)` gives `1` when multiplied by `b`.

Write the function `workshopChance(n, t, parent)` (in Python and C: `workshop_chance`) that returns the `n` values for junctions `1..n`.
