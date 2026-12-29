For every starting stand, find the earliest minute at which all marshals have the news.

- There are `n` stands with one marshal each, joined by `n - 1` phone lines into a tree.
- The news goes to **one** marshal at minute `0`. A marshal at stand `v` who gets it:
  1. first spends `d_v` minutes marking a chart;
  2. then phones neighbours **one call at a time**, in any order. Each call takes `1` minute, and the other marshal has the news when it ends.
- A marshal never calls back the teller. Different marshals can call at the same time.
- A marshal with nobody left to call need not finish marking.

**For every stand `s`, find the smallest minute at which all have the news if it starts at `s`.**

Write the function `spreadTimes(d, u, v)` (in Python and C: `spread_times`). It returns `n` minutes, for `s = 1` to `n`.
