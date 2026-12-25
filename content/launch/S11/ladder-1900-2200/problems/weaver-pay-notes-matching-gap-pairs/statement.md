A weavers' cooperative has `n` weavers. Nobody remembers the exact daily wages, but notes keep arriving. A note `(a, b, d)` says: weaver `a` earns exactly `d` rupees more than weaver `b` (`d` may be zero or negative).

The notes are read in order. A note that **contradicts** what the earlier accepted notes already prove is thrown away.

The difference between two weavers is **known** when the accepted notes prove it. The cooperative gives a festival award to a pair whose wages differ by exactly `k` rupees.

**After each note, count the unordered pairs of different weavers whose difference is known and equals `k` (in either direction). For a thrown-away note, give `-1` instead.**

Write the function `gapPairs(n, k, notes)` (in Python and C: `gap_pairs`) that returns one number for each note.
