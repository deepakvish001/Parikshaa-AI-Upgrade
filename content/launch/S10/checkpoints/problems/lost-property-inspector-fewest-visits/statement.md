Find the fewest visit days that see every item, and count the day sets of that size.

- There are `n` items. Item `i` was in the office from day `a[i]` to day `b[i]`, both included.
- On a visit day the inspector sees every item in the office that day.
- She must see **every item at least once**, on as few days as possible.

**Find the smallest number of visit days, and count the different sets of days of that size that work**, modulo `1000000007`. Two sets differ if some day is in one and not the other.

Write the function `planVisits(a, b)` (in Python and C: `plan_visits`) that returns both numbers.
