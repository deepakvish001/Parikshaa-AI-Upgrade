**Trial division, done right.** To factorize 1 number n, try i = 2, 3, 4, ... while `i * i <= n`. Each time i divides n, divide it out completely and count how many times: that count is the exponent of i. When the loop ends, if n is still more than 1, what is left is **1 prime**, bigger than √ of the original n.

```
for i = 2 while i * i <= n:
    if n % i == 0:
        e = 0
        while n % i == 0: n = n / i; e = e + 1
        record (i, e)
if n > 1: record (n, 1)
```

3 points hide in these 6 lines.

- **i is always prime when it divides.** By the time i = 6 comes, every 2 and every 3 has been divided out, so 6 cannot divide n. You try composite i too, but they never match, so no prime test is needed.
- **The bound shrinks.** The test reads the current n, which gets smaller with every division. 360 needs 2 tries: after dividing out 2^3 and 3^2, n = 5, and the next i = 4 has 4 · 4 > 5. 10^12 = 2^12 · 5^12 needs 4. The slow cases are primes and products of 2 big primes: 999999999989 is prime and takes 999998 tries, and 999966000289 = 999983^2 takes 999982.
- **i and i · i are 64-bit.** With n up to 10^12, i reaches 10^6, and `i * i` reaches 10^12, far past `int`. Write `long long i` or `long i`. Never write `i <= sqrt(n)`: for n near 10^18 a `double` square root can be off by 1, and then you miss a factor or test 1 too many.

So 1 number up to 10^12 costs about 10^6 tries, and 1 number up to 10^18 would cost 10^9, too slow; that needs Pollard's rho, a later-stage method.

**Many numbers up to 10^12: divide by primes only.** For q = 2000 numbers, plain trial division is up to 2000 · 10^6 = 2 · 10^9 tries. Composite i never match, so skip them: sieve the primes up to 10^6 once, and try only those. There are 78498 of them, so the worst case drops to 2000 · 78498 ≈ 1.6 · 10^8 simple steps. The leftover rule is the same: if n > 1 after all primes p with p · p ≤ n, it is 1 prime.

**Many numbers up to 10^7: use the SPF table.** As in section 2, the factorization is a walk of at most about 23 steps. Pick the tool by the size of the numbers and by how many there are, not by habit.

**From factors to divisors.** Write n = p1^e1 · p2^e2 · ... · pk^ek. A divisor picks, for every prime, a power from p^0 to p^e. So:

- **d(n) = (e1 + 1)(e2 + 1)...(ek + 1).** 360 = 2^3 · 3^2 · 5 has 4 · 3 · 2 = 24 divisors.
- **σ(n) = (1 + p1 + ... + p1^e1) · ... · (1 + pk + ... + pk^ek).** For 360: 15 · 13 · 6 = 1170.
- **φ(n) = n · (1 − 1/p1) · ... · (1 − 1/pk)**, or, without fractions, the product of `p^(e - 1) * (p - 1)`. For 360: 4 · 6 · 4 = 96.

These formulas are what worked example 2 checks against its tables, for all 10^6 values at once.

**Perfect squares and the exact square root.** n has an odd number of divisors exactly when n is a perfect square, because only then does 1 divisor pair with itself. To test it for n up to 10^18, take `r = (long long) sqrtl(n)` in C++ or `(long) Math.sqrt(n)` in Java, and then fix r: while `r * r > n`, take 1 off; while `(r + 1) * (r + 1) <= n`, add 1. After the fix, r is exactly ⌊√n⌋, and n is a square when `r * r == n`. The `double` value alone is not enough near 10^18.

**Legendre's formula: primes inside n!.** How many times does p divide n! = 1 · 2 · ... · n? Every multiple of p gives 1 factor: ⌊n/p⌋ of them. Every multiple of p^2 gives 1 more: ⌊n/p^2⌋. Then p^3, and so on:

**exponent of p in n! = ⌊n/p⌋ + ⌊n/p^2⌋ + ⌊n/p^3⌋ + ...**

For 100! and p = 2: 50 + 25 + 12 + 6 + 3 + 1 = 97. The trailing zeros of n! that you counted in stage S2 are this formula for p = 5, since 2s are always more. Compute it **by dividing n**, not by building p^k: `while (n > 0) { n /= p; e += n; }`. Building p^k for n = 10^18 and p near 10^6 overflows after 3 steps; dividing never does. It costs about log_p n steps, 60 for p = 2 and n = 10^18.

**Worked example 4** factorizes 6 numbers by trial division and prints how many tries each took, then checks Legendre's formula for 100! against counting p in each of 1 to 100, and finishes with (10^18)!: the exponent of 2 is 999999999999999976, which is 10^18 − 24, because the formula for p = 2 always gives n minus the number of 1 bits of n.
