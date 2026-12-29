`a[0], a[1], ..., a[n-1]` are the bread packets sold each day. A **stretch** is one or more days in a row, and its average is its total packets divided by its number of days.

**Count the stretches whose average is exactly `p/q`** (which need not be a whole number). Two stretches are different if they start or end on different days.

Write the function `countStretches(p, q, a)` (in Python and C: `count_stretches`) that returns the count.
