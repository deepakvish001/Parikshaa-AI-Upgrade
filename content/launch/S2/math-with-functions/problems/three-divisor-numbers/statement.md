You get some values of `n`. **For each `n`, how many numbers `x` from 1 to `n` (both included) have exactly 3 divisors?**

For example, 9 has the divisors 1, 3 and 9, so it counts. 6 has four divisors (1, 2, 3 and 6), and 16 has five (1, 2, 4, 8 and 16), so they do not count. 1 has only one divisor.

Write it with two functions:

- `isPrime(n)` returns true if `n` is prime, and false otherwise;
- `countThreeDivisors(n)` returns how many numbers from 1 to `n` have exactly 3 divisors, and it should use `isPrime`.

`n` can be as big as `10^10`, so checking every number one by one is far too slow. If no number fits, print 0.
