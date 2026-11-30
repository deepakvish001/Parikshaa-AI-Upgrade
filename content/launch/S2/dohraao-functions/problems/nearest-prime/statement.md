At the Dussehra fair in Kota, every visitor gets a token with a number `n`. The prize stall has a strange rule: **prizes carry only prime numbers**. A visitor gets the prize whose number is the **prime closest to `n`**.

If `n` itself is prime, the visitor gets prize `n`. If two primes are equally close, one below `n` and one above, the visitor gets the **smaller** one. For example, token 4 is 1 away from both 3 and 5, so it gets prize 3.

You get `t` visitors. **For each visitor, print the prime number closest to `n`; on a tie, print the smaller prime.**

Write two functions:

- `isPrime(n)` returns true if `n` is prime, and false otherwise;
- `nearestPrime(n)` returns the closest prime, and it should use `isPrime`.

A prime is a number bigger than 1 whose only divisors are 1 and itself, so 0 and 1 are not prime. Token 1 has no prime below it, and its prize is 2. Tokens go up to `10^9`, so `isPrime` must stop at the square root. The answer can be a little bigger than `10^9`: token `1000000000` gets prize `1000000007`.
