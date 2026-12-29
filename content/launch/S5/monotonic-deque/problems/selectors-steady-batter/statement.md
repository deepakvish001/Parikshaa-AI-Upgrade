A batter scored `s[i]` runs in match `i`, over `n` matches. The **floor** of a stretch of exactly `k` matches in a row is the lowest score in it.

**Find the stretch of `k` matches with the highest floor. Print that floor and the number of the first match of the stretch.** Matches are numbered from 1. On a tie, print the **earliest** stretch.

Write the function `windowMins(s, k)` (in Python and C: `window_mins`). It returns the floor of every stretch of `k` matches, from left to right: the stretch starting at match 1, then at match 2, and so on. Then pick the answer from that list.
