Seats are numbered 1, 2, 3, and so on. You get two numbers `l` and `r`. **How many prime numbers are there from `l` to `r`, both included?** A prime is a number greater than 1 whose only divisors are 1 and itself. So **1 is not prime**, and 2 is the smallest prime.

Write two functions:

- `isPrime(n)` returns true if `n` is prime, checking divisors only while `i * i <= n`;
- `countPrimes(l, r)` returns how many numbers from `l` to `r` are prime, and it should use `isPrime`.

If there is no prime in the block, print 0.
