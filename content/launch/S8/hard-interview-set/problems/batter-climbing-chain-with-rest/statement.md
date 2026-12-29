**Find the largest number of matches you can pick from an array `score`, under the two rules below.** `score[i]` is the runs in match `i`, for `n` matches.

Picks keep their original order. For two picks next to each other:

- the later match number must be at least `G` more than the earlier one;
- the later score must be **higher** than the earlier score, but by **at most** `D` runs.

Picking just one match is always allowed.

Write the function `longestClimb(score, G, D)` (in Python and C: `longest_climb`).
