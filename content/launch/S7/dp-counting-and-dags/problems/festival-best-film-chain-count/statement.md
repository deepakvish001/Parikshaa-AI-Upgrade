Find the largest value of a film plan, and how many different plans have it.

- There are `n` films. Film `i` has a score `s[i]`, which may be negative or zero.
- There are `m` links: film `b[j]` can be watched right after film `a[j]`. They never form a circle.
- A **plan** is one or more films in a row, each linked from the one before.
- It may start at **any** film and stop at **any** film. Its value is the sum of its scores.

**Return the largest value and the number of plans with it, modulo `1000000007`.**

Write the function `bestPlans(s, a, b)` (in Python and C: `best_plans`) that returns the value and the count.
