A depot runs two bus routes. On one route a bus leaves every `a` minutes, on the other every `b` minutes, with `a ≤ b`. The old time table only records two facts: the **gcd** of `a` and `b` was `g`, and their **lcm** was `l`. The gcd is the largest number that divides both; the lcm is the smallest positive number that both divide.

The depot also has a rule: each gap must be from `lo` to `hi` minutes, both ends allowed.

**Find how many pairs `(a, b)` with `a ≤ b` fit all of this, and the smallest value of `b − a` among them.** If no pair fits, the answer is `0 -1`.

Write the function `routePairs(g, l, lo, hi)` (in Python and C: `route_pairs`).
