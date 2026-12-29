There are `n` coins with unknown weights, and `q` notes: `a b d` means **coin `b` is exactly `d` mg heavier than coin `a`** (`d` may be negative).

- A note **clashes** if the notes accepted before it already fix the difference of `a` and `b` to another number. It is ignored; every other note is accepted.
- A pair of different coins is **certain** if the accepted notes fix the difference of their weights, and that difference is `T` or `-T`.

**After each note, print the number of certain pairs.** The pair `x`, `y` is the same pair as `y`, `x`.

Write the function `pairCounts(n, T, notes)` (in Python and C: `pair_counts`) that returns one number per note.
