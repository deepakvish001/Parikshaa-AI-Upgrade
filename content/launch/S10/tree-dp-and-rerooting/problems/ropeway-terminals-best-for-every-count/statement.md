There are `n` hill villages joined by `n - 1` tracks, and you can go from any village to any other. A ropeway company wants to build terminals in some of the villages, at most one in each.

Track `i` joins villages `u[i]` and `v[i]`. Its earning depends on how many of its two ends have a terminal:
- exactly one end: it earns `a[i]` rupees,
- both ends: it earns `b[i]` rupees,
- no end: it earns nothing.

`a[i]` can be larger than `b[i]` or smaller. The company has not decided how many terminals to build. **For every `k` from `0` to `n`, find the largest total earning when exactly `k` villages get a terminal.**

Write the function `terminalEarnings(n, u, v, a, b)` (in Python and C: `terminal_earnings`) that returns these `n + 1` numbers.
