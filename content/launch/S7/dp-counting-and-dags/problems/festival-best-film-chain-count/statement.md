A film festival screens `n` films. Meera has a score `s[i]` for film `i`: the joy it gives her. A score may be negative or zero. There are `m` links: link `j` says that film `b[j]` can be watched right after film `a[j]`, because of show timings. The links never form a circle.

A **plan** is one or more films in a row, where each next film is linked from the one before. A plan may start at **any** film and stop at **any** film. Its value is the sum of its scores.

**Find the largest value of a plan, and the number of different plans with that value, modulo `1000000007`.**

Write the function `bestPlans(s, a, b)` (in Python and C: `best_plans`) that returns the value and the count.
