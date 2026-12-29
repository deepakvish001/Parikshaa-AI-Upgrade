Count the ways to split `n` jobs, **in the given order**, into days.

Job `i` takes `h[i]` hours. Each day does the next one or more jobs, and every job is done on exactly one day. The hours of a day are the sum of its jobs.

- No day may have more than `R` hours.
- A day with more than `H` hours is a **long day**. **Two long days cannot be next to each other.**

**Return the number of different ways, modulo `1000000007`.** Two ways differ if some job starts a new day in one and not in the other.

Write the function `countPlans(H, R, h)` (in Python and C: `count_plans`).
