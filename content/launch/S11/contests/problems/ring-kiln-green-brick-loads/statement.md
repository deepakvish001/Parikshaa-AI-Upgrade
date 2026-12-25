Balbir has a brick kiln shaped like a ring. It has `n` chambers, numbered `1` to `n` around the ring, so chamber `1` comes right after chamber `n`.

He has `m` truck loads of raw bricks for this round of firing. Load `j` may be put in any one chamber on the stretch that starts at chamber `l` and goes forward around the ring up to chamber `r`. If `l > r`, the stretch passes from chamber `n` to chamber `1`. If `l = r`, it is that single chamber.

Chamber `i` can take at most `cap[i]` loads in the round. A load is never split, and a load that gets no chamber waits for the next season.

**Find the largest number of loads that can be put in the kiln.**

Write the function `maxLoads(n, cap, loads)` (in Python and C: `max_loads`) that returns this number.
