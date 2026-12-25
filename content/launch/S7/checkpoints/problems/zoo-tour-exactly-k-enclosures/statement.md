A zoo has `n` enclosures joined by paths, so that there is exactly one way between any two. The gate is at enclosure `1`. Enclosure `i` gives `joy[i]` points when visited. Every enclosure `i > 1` has one path to enclosure `parent[i]`, the next one towards the gate, and that path is `len[i]` metres long.

A tour starts at the gate, visits **exactly `k` different enclosures** (the gate counts as one) and walks back to the gate. To reach an enclosure the visitor must pass through, and so visit, every enclosure on the way. Each path used is walked **twice**, out and back, and every metre walked costs `1` point.

**Find the largest score: total joy of the visited enclosures minus the metres walked.** It may be negative.

Write the function `bestTour(k, parent, length, joy)` (in Python and C: `best_tour`) that returns this score.
