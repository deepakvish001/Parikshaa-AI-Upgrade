A tower crew has `n` jobs that must be done **in the given order**. Job `i` takes `h[i]` hours. The crew splits the list into days: each day does the next one or more jobs, and every job is done on exactly one day.

The hours of a day are the sum of its jobs.

- No day may have more than `R` hours.
- A day with more than `H` hours is a **long day**. **Two long days cannot be next to each other.**

**Count the different ways to split the jobs into days.** Two ways differ if some job starts a new day in one and not in the other. Print the count modulo `1000000007`.

Write the function `countPlans(H, R, h)` (in Python and C: `count_plans`) that returns this number.
