Count the ways to hop across a row of stones, modulo `1000000007`.

- Stones are numbered `0` to `n-1`. In the string `field`, `.` is a dry stone and `#` is under water.
- Start on stone `0` and reach stone `n-1`. Both are always dry.
- **Each hop goes forward by at least `lo` and at most `hi` stones**, and may land only on dry stones.
- Two ways are different if the stones landed on differ.

**Return the number of ways modulo `1000000007`.**

Write the function `countCrossings(field, lo, hi)` (in Python and C: `count_crossings`) that returns this count.
