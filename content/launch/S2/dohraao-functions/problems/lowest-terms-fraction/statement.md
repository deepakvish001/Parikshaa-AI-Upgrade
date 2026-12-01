Neha's little brother Golu is in Class 6 in Lucknow. His maths worksheet has many fractions, and the teacher wants every answer in **lowest terms**. Neha checks his work every night, so she wants a small program that gives the right answer for each fraction.

A fraction `p/q` is in lowest terms when no whole number bigger than 1 divides both `p` and `q`. For example, 84/36 becomes 7/3, because 12 divides both sides: 84 / 12 = 7 and 36 / 12 = 3.

Some answers on the worksheet are **zero**, like 0/9. Zero in lowest terms is always written as **0/1**.

You get `t` fractions. **For each fraction `p/q`, print it in lowest terms, as `a/b`.**

Write it with two small functions:

- `gcdOf(a, b)` returns the greatest common divisor of `a` and `b`, with Euclid's rule;
- `printLowest(p, q)` divides **both** `p` and `q` by `gcdOf(p, q)` and prints the result.

A fraction can be bigger than 1, like 20/7: keep the top and the bottom in their places. If `p` and `q` are equal, the answer is 1/1. The numbers can be as big as 10^12, so use 64-bit integers.
