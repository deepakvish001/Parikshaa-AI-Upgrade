Salim writes down how many bread packets his kirana shop sells each day: `a[0], a[1], ..., a[n-1]`. His supplier asks about a target of `p/q` packets a day, which need not be a whole number.

A **stretch** is one or more days in a row. Its average is the total of its packets divided by its number of days.

**Count the stretches whose average is exactly `p/q`.** Two stretches are different if they start or end on different days.

Write the function `countStretches(p, q, a)` (in Python and C: `count_stretches`) that returns the count.
