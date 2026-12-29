**For each of `t` depots, print the smallest number of minutes, more than 0, after which all three buses leave together again.**

Three routes send a bus every `a`, `b` and `c` minutes, and all three leave together at the start (6 in the morning). With 4, 6 and 10, the first leaves at 4, 8, 12, ..., the second at 6, 12, 18, ..., the third at 10, 20, 30, ..., and all meet first at minute **60**.

Write three functions:

- `gcdOf(a, b)` returns the greatest common divisor by Euclid's rule;
- `lcmOf(a, b)` returns the least common multiple using `gcdOf`;
- `solve()` reads one depot and prints its answer with `lcmOf(lcmOf(a, b), c)`.

Gaps are at most 10^6, but the answer can be close to 10^18. Use 64-bit integers everywhere, and in `lcmOf` divide before you multiply.
