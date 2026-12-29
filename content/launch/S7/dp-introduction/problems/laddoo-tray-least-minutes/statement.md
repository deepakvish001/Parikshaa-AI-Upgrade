Reduce `n` laddoos to exactly 1 in the smallest total time.

In one move you may do one of these, and each takes some minutes:

- eat 1 laddoo, which takes `a` minutes;
- if the count is even, give half of them away, which takes `b` minutes;
- if the count divides by 3, give two thirds of them away, keeping one third, which takes `c` minutes.

**Return the smallest total time in minutes to reach exactly 1 laddoo.**

Write the function `leastMinutes(n, a, b, c)` (in Python and C: `least_minutes`) that returns this time.
