At Assi Ghat in Varanasi, the boatmen keep a record of the Ganga. Every morning for `n` days, Kallu reads the water level on the stone gauge: `a[1], a[2], …, a[n]`, in millimetres.

A boatman who ties his boat on day `d` sets the rope for that day's level, with `c` millimetres of slack. The boat is safe as long as the water stays at most `c` above the level of day `d`. It is in **danger** on the first later day `j > d` when the level is **more than** `c` above: `a[j] > a[d] + c`. A rise of exactly `c` is still safe.

**For every day `d`, print how many days the boat tied on day `d` stays safe before the danger day, that is `j − d`.** If no later day in the record is a danger day, print `-1`.

For example, with `c = 2` and the levels `3 1 4 6 2 7`: a boat tied on day 1 (level 3) is in danger when the level is above 5, which first happens on day 4 (level 6), so the answer is 3. A boat tied on day 3 (level 4) needs a level above 6: day 4 has exactly 6, which is still safe, so the danger day is day 6 and the answer is 3. Day 4 (level 6) never sees a level above 8: `-1`.

Write a function `daysToDanger(a, c)` (in Python and C: `days_to_danger`) that returns the `n` answers. There can be 120000 days, and a walk forward from every day can take `n²/2` steps when the river falls for weeks: the whole call must run in `O(n log n)` time or faster.
