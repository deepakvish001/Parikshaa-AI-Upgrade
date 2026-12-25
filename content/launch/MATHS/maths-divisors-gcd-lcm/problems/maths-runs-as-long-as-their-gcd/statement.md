A shop notes how many soaps it sold each day: `a[0], a[1], ..., a[n-1]`. For a **run** (one or more days in a row), its **box size** is the gcd of its numbers. The gcd is the largest number that divides all of them; the gcd of one number is that number.

A run is **matched** when its box size is exactly equal to the number of days in it.

**Count the matched runs.** Two runs are different if they start or end on different days, even when they hold the same numbers.

Write the function `countRuns(a)` (in Python and C: `count_runs`) that returns the count.
