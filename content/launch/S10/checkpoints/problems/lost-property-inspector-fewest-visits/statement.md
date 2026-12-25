An airport's lost-and-found office had `n` items. Item `i` stayed in the office from day `a[i]` to day `b[i]`, both days included.

An inspector will pick some days to visit. On a visit day she sees every item that is in the office on that day. She must see **every item at least once**, and she wants to visit on as few days as possible.

**Find the smallest number of visit days, and count the different sets of days of that size that work.** Print the count modulo `1000000007`. Two sets are different if some day is in one and not in the other.

Write the function `planVisits(a, b)` (in Python and C: `plan_visits`) that returns both numbers.
