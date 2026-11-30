Swargate bus depot in Pune runs three city routes. The first route sends a bus out every `a` minutes, the second every `b` minutes, and the third every `c` minutes. At 6 in the morning, all three buses leave the depot **at the same moment**.

Shinde kaka, the depot manager, wants to put one big board at the gate: **after how many minutes will all three routes again send a bus out at the same moment?**

For example, with gaps 4, 6 and 10 minutes, the first route leaves at minutes 4, 8, 12, ..., the second at 6, 12, 18, ..., and the third at 10, 20, 30, .... The first time all three leave together again is minute **60**.

You get `t` depots to check. **For each one, print the smallest number of minutes, more than 0, after which all three buses leave together again.**

Write it with three small functions:

- `gcdOf(a, b)` returns the greatest common divisor, with Euclid's rule;
- `lcmOf(a, b)` returns the least common multiple, using `gcdOf`;
- `solve()` reads one depot and prints its answer, using `lcmOf(lcmOf(a, b), c)`.

The gaps are at most 10^6, but the answer can be close to 10^18. Use 64-bit integers everywhere, and in `lcmOf` divide before you multiply.
