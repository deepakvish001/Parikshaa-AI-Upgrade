After Diwali, Nani has a tray with `n` laddoos. She wants exactly 1 left, for herself. In one move she may do one of these, and each takes her some minutes:

- eat 1 laddoo, which takes `a` minutes;
- if the count is even, give half of them to the neighbours, which takes `b` minutes;
- if the count divides by 3, give two thirds of them to the temple, keeping one third. This takes `c` minutes.

**Find the smallest total time in minutes to reach exactly 1 laddoo.**

Write the function `leastMinutes(n, a, b, c)` (in Python and C: `least_minutes`) that returns this time.
