Find how long a surge light was on, and in how many separate stretches.

For each minute `m`, the light looks at the orders in minutes `m - w + 1, ..., m` (the last `w` minutes). It is on at minute `m` exactly when there are at least `k` such orders.

- You get the minute of every order, in non-decreasing order. Several can share a minute.
- The light keeps working after the last order, until the window has too few.

**Find the total number of minutes the light was on, and the number of separate stretches.** A stretch is a longest run of consecutive minutes with the light on.

Write the function `surgeReport(times, w, k)` (in Python and C: `surge_report`) that returns these two numbers.
