## Problem

**Find the fastest way to lift every net once, starting at the jetty.**

```text
Input    Output
2        4
0 2 3
2 0 10
3 1 0
```

Net 1 is closer to the jetty, but from there net 2 is 10 away. Going to net 2 first and then net 1 costs only 4.

## Understand The Problem

- `t[a][b]` is the time from `a` to `b`, and may differ from `t[b][a]`.
- The trip starts at point 0 and ends at whichever net is lifted last.
- Each net is lifted exactly once.

> **Note:** With at most 14 nets there are 16384 sets, and 14 possible last nets for each.

## Coming Up With The Solution

### Example 1: a cheap first hop that costs more

Take 2 nets with t[0][1] = 5, t[0][2] = 6, t[1][2] = 9 and t[2][1] = 2. The order 1, 2 costs 5 + 9 = 14. The order 2, 1 costs 6 + 2 = 8. The answer is 8.

**Why this example?** The nearest net comes first in the worse order, so it shows why picking greedily fails.

### Brute force

Try all orders of the nets. Fourteen nets have about 87 billion orders, which is too slow.

### Optimal

Two half routes over the same nets that end at the same net differ only in time, so keep the faster one. Let `dp[mask][last]` be that time. Set `dp[1 << i][i] = t[0][i + 1]`. From each state, sail to any net outside `mask`. The answer is the smallest `dp` value of the full set.

## Writing The Solution

Read the input, call `shortestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jetty-boat-every-net-once-run]]

The time complexity is O(2^n · n^2) and the extra space is O(2^n · n).

Common mistake: adding the way back to the jetty. Here the boat stays at the last net.

**For routes through a few points, remember the visited set and the current point.**
