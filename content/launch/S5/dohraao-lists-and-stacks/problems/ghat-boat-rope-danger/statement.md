For every day, find how many days pass until the water level is more than `c` above that day's level.

`a[1], a[2], …, a[n]` are the daily water levels. A boat tied on day `d` is safe while the level stays at most `c` above day `d`. The **danger day** is the first later day `j > d` with `a[j] > a[d] + c`; a rise of exactly `c` is still safe.

**For every day `d`, print `j − d`**, or `-1` if there is no danger day.

For example, with `c = 2` and levels `3 1 4 6 2 7`: day 1 (level 3) needs above 5, first on day 4 (level 6): 3. Day 3 (level 4) needs above 6: day 4 has exactly 6, safe, so it is day 6: 3. Day 4 (level 6) never sees above 8: `-1`.

Write `daysToDanger(a, c)` (in Python and C: `days_to_danger`) that returns the `n` answers. There can be 120000 days, and walking forward from every day can take `n²/2` steps, so run in `O(n log n)` time or faster.
