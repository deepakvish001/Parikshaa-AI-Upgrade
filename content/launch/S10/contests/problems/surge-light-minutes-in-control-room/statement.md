A food delivery control room has a red **surge light**. For each minute `m`, the light looks at the orders that came in minutes `m - w + 1, ..., m` (the last `w` minutes). It is on for minute `m` exactly when there are at least `k` such orders.

You get the minute of every order of the day, in non-decreasing order. Several orders can come in the same minute. The light keeps working after the last order, until the window becomes too empty.

**Find the total number of minutes for which the light was on, and the number of separate stretches in which it was on.** A stretch is a longest run of consecutive minutes with the light on.

Write the function `surgeReport(times, w, k)` (in Python and C: `surge_report`) that returns these two numbers.
