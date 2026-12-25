A museum wants to build show cases, each with two coins whose weights differ by exactly `T` milligrams. It has `n` coins with unknown weights. The restorer weighs them against each other and writes `q` notes: `a b d` means **coin `b` is exactly `d` mg heavier than coin `a`** (`d` may be negative).

Some notes are wrong. A note **clashes** if the notes accepted before it already fix the difference of `a` and `b`, and fix it to another number. A clashing note is ignored. Every other note is accepted.

A pair of different coins is **certain** if the accepted notes fix the difference of their weights, and that difference is `T` or `-T`.

**After each note, print the number of certain pairs.** The pair of coins `x`, `y` is the same pair as `y`, `x`.

Write the function `pairCounts(n, T, notes)` (in Python and C: `pair_counts`) that returns one number per note.
