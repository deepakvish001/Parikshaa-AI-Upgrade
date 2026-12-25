A league shows a highlights reel of one batter. She played `n` matches and scored `score[i]` runs in match `i`.

The reel picks some matches in their original order. Between two picks next to each other in the reel:

- the later match number must be at least `G` more than the earlier one;
- the later score must be **higher** than the earlier score, but by **at most** `D` runs.

A reel with one match is always allowed.

**Find the largest number of matches the reel can have.**

Write the function `longestClimb(score, G, D)` (in Python and C: `longest_climb`).
