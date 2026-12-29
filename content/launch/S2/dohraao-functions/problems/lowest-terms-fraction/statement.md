**For each of `t` fractions `p/q`, print it in lowest terms as `a/b`.**

A fraction is in lowest terms when no whole number bigger than 1 divides both parts: 84/36 becomes 7/3, since 12 divides both (84 / 12 = 7 and 36 / 12 = 3). A zero fraction like 0/9 is always written **0/1**.

Write two functions:

- `gcdOf(a, b)` returns the greatest common divisor by Euclid's rule;
- `printLowest(p, q)` divides **both** by `gcdOf(p, q)` and prints the result.

A fraction can be bigger than 1, like 20/7: keep top and bottom in their places. If `p` equals `q`, the answer is 1/1. Numbers can be up to 10^12, so use 64-bit integers.
