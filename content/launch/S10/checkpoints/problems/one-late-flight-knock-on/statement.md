One aircraft flies `n` flights one after another in a day, numbered `1` to `n` in the order it flies them. On the ground between flight `j` and flight `j+1` the schedule has `b_j` spare minutes.

If flight `j` is `x` minutes late, flight `j+1` is `max(0, x - b_j)` minutes late: the spare time eats the delay.

The planner asks `q` separate "what if" questions. In each one, all flights are on time except that flight `i` becomes `d` minutes late. **For each question, find how many flights are late (by 1 minute or more), and the total of their late minutes.** Flight `i` itself is counted. Flights before `i` are not late. One question does not change the next one.

Write the function `knockOn(n, buffer, queries)` (in Python and C: `knock_on`) that returns the two numbers for every question.
