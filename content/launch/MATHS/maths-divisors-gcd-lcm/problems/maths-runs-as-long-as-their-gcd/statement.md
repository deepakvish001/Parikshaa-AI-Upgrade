**Count the matched runs** in the list `a[0], a[1], ..., a[n-1]` of soaps sold each day.

- A **run** is one or more days in a row.
- Its **box size** is the gcd of its numbers: the largest number that divides all of them. The gcd of one number is that number.
- A run is **matched** when its box size is exactly equal to the number of days in it.
- Two runs are different if they start or end on different days, even when they hold the same numbers.

Write the function `countRuns(a)` (in Python and C: `count_runs`) that returns the count.
