**For each of `t` pairs `a b`, print the gcd and the lcm on one line, with one space between.**

The **gcd** is also called HCF; the **lcm** is the least common multiple. For 12 and 18 they are 6 and 36, and **gcd × lcm = a × b** (6 × 36 = 216 = 12 × 18).

Write two functions:

- `gcdOf(a, b)` returns the gcd by Euclid's rule;
- `lcmOf(a, b)` returns the lcm using `gcdOf`: divide by the gcd first, then multiply.

The numbers are at most 10^9, but the lcm can be close to 10^18, so use a 64-bit integer. Print whole numbers only: 36, not 36.0.
