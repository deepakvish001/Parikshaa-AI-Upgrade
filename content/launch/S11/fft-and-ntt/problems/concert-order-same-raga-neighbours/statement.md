A concert has `n` songs from `r` ragas, and raga `i` has `c[i]` songs, so `n = c[1] + c[2] + ... + c[r]`.

A programme is a list of **raga names only**. Two programmes are different if at some place they name different ragas.

A **repeat** is a pair of neighbouring places with the same raga.

**For every `K = 0, 1, ..., n−1`, count the programmes with exactly `K` repeats**, modulo `998244353`.

Write the function `neighbourCounts(c)` (in Python and C: `neighbour_counts`) that returns these `n` counts.
