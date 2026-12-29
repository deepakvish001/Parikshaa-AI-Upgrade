Choose a tour of exactly `k` enclosures from the gate and back with the largest score.

- `n` enclosures form a tree with the gate at enclosure `1`.
- Enclosure `i` gives `joy[i]` points. Each `i > 1` has a path of `len[i]` metres to `parent[i]`, towards the gate.
- A tour starts at the gate, visits **exactly `k` different enclosures** (the gate counts) and returns to the gate.
- Every enclosure on the way to another is visited too.
- Each used path is walked **twice**, and every metre walked costs `1` point.

**Return the largest score: total joy minus metres walked.** It may be negative.

Write the function `bestTour(k, parent, length, joy)` (in Python and C: `best_tour`) that returns this score.
