**For each of `t` numbers `n`, print the prime closest to `n`; on a tie, the smaller prime.**

If `n` is prime, the answer is `n`. Token 4 is 1 away from both 3 and 5, so the answer is 3.

Write two functions:

- `isPrime(n)` returns true if `n` is prime, else false;
- `nearestPrime(n)` returns the closest prime, using `isPrime`.

A prime is bigger than 1 with only the divisors 1 and itself, so 0 and 1 are not prime. 1 has no prime below it, so its answer is 2. `n` goes up to `10^9`, so `isPrime` must stop at the square root. The answer can be a little bigger than `10^9`: `1000000000` gives `1000000007`.
