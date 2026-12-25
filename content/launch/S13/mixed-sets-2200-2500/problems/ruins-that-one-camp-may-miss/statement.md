Under the dunes lie `n` ruins. They are joined by `n - 1` tunnels, and from every ruin you can walk to every other ruin through the tunnels.

For `q` nights the explorers plan camps. On one night they stay at `k` different ruins. Every camp has its own reach: the camp at ruin `c_i` can help at every ruin that is at most `r_i` tunnels away from `c_i`. Its own ruin is `0` tunnels away.

One camp may fall asleep. So a ruin is **safe** that night if at most one of the `k` camps can **not** help there. In other words, at least `k - 1` camps can help at this ruin.

**For each night, count the safe ruins.** The nights do not affect each other.

Write the function `safeRuins(n, tunnels, nights)` (in Python and C: `safe_ruins`) that returns the `q` answers.
