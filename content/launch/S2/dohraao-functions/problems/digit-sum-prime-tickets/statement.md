**For each of `t` ticket numbers, print `LUCKY` if the sum of its digits is prime, else `PLAIN`.**

For example, 2003 has digit sum 2 + 0 + 0 + 3 = 5, and 5 is prime, so `LUCKY`. 121 has 1 + 2 + 1 = 4, and 4 = 2 × 2 is not prime. **1 is not a prime**, so ticket 10 (digit sum 1) is `PLAIN`.

Write two functions:

- `digitSum(n)` returns the sum of the digits of `n`;
- `isPrime(x)` returns true if `x` is prime.

A ticket is lucky when `isPrime(digitSum(n))` is true.

Numbers can be up to 10^18. They do not fit in a 32-bit `int`.
