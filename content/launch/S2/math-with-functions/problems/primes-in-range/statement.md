The seats in the Shivaji Park stadium are numbered 1, 2, 3, and so on. For the Diwali cricket match, every seat whose number is **prime** gets a free laddoo. Pappu runs the laddoo stall for one block of seats: from seat `l` to seat `r`, **both included**.

**How many prime seat numbers are there from `l` to `r`?**

A prime is a number greater than 1 whose only divisors are 1 and itself. So **1 is not prime**, and 2 is the smallest prime.

Write two functions:

- `isPrime(n)` returns true if `n` is prime, checking divisors only while `i * i <= n`;
- `countPrimes(l, r)` returns how many numbers from `l` to `r` are prime, and it should use `isPrime`.

If there is no prime in the block, print 0.
