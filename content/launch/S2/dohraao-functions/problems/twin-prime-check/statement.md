**For each of `t` numbers `n`, print YES if `n` and `n + 2` are both prime, else NO.**

A prime is bigger than 1 with only the divisors 1 and itself. **1 is not prime.**

Write two functions:

- `isPrime(n)` returns true if `n` is prime;
- `isTwinStart(n)` returns true if `n` and `n + 2` are both prime, calling `isPrime` twice.

11 and 13 are prime, so 11 gives YES. 7 gives NO, because 9 = 3 × 3.
