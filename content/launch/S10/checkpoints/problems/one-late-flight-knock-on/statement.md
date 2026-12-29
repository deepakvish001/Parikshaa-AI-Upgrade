For each question, find how many flights become late and their total late minutes.

- One aircraft flies `n` flights, numbered `1` to `n` in order. Between flight `j` and `j+1` there are `b_j` spare minutes.
- If flight `j` is `x` minutes late, flight `j+1` is `max(0, x - b_j)` minutes late.
- There are `q` separate questions: all flights on time except flight `i`, which is `d` minutes late.

**For each, find how many flights are late (1 minute or more) and the total late minutes**, counting flight `i`. Earlier flights are not late.

Write the function `knockOn(n, buffer, queries)` (in Python and C: `knock_on`) that returns the two numbers for every question.
