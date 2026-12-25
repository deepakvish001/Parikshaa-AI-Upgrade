A polling booth has one voting machine and two lines: one for senior voters and one for all others. `n` voters come. Voter `i` arrives at minute `a[i]`, joins the back of the line for `s[i]` (`1` senior, `0` other), and is ready to wait `w[i]` minutes.

One vote takes `d` minutes. The machine is free at minute `0`. Each time it is free, at minute `T`:

1. Everyone with `a[i] ≤ T` is in a line. Voters who arrive at the same minute stand in input order.
2. A voter with `a[i] + w[i] < T` has gone home and is not in any line.
3. If both lines are empty, the machine waits for the next arrival.
4. Otherwise the front senior votes. But if the last `k` or more votes were all by seniors and the line of the others is not empty, the front of that line votes. When only one line has people, its front votes.
5. The voter finishes at `T + d`. The machine is then free, except that after every `m`-th vote it is first checked for `r` minutes.

**For every voter, find the minute at which they finish voting.**

Write the function `boothTimes(d, k, m, r, a, s, w)` (in Python and C: `booth_times`) that returns these minutes in input order, with `-1` for voters who go home.
