There are `n` weavers, and notes arrive one by one; a note `(a, b, d)` says weaver `a` earns exactly `d` rupees more than weaver `b` (`d` may be zero or negative). **After each note, count the unordered pairs of different weavers whose difference is known and equals `k` (in either direction). For a thrown-away note, give `-1` instead.**

- A note that **contradicts** what the earlier accepted notes already prove is thrown away.
- A difference is **known** when the accepted notes prove it.

Write the function `gapPairs(n, k, notes)` (in Python and C: `gap_pairs`) that returns one number for each note.
