A ring-shaped kiln has `n` chambers, numbered `1` to `n` around the ring, so chamber `1` comes right after chamber `n`.

There are `m` truck loads. Load `j` may be put in any one chamber on the stretch that starts at chamber `l` and goes forward round the ring up to chamber `r`. If `l > r`, the stretch passes from chamber `n` to chamber `1`. If `l = r`, it is that single chamber.

Chamber `i` can take at most `cap[i]` loads. A load is never split, and may be left out.

**Find the largest number of loads that can be put in the kiln.**

Write the function `maxLoads(n, cap, loads)` (in Python and C: `max_loads`) that returns this number.
