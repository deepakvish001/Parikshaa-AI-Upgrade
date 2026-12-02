**The idea.** Write down every number from 2 to N. The smallest one, 2, is prime. Cross off every multiple of 2. The next number that is not crossed off, 3, must be prime, since no smaller prime divides it. Cross off its multiples. Keep going. When you are done, the numbers left are exactly the primes. This is the **sieve of Eratosthenes**.

```
composite[0..N] = all false
for p = 2 while p * p <= N:
    if composite[p]: skip               (only primes cross off)
    for j = p * p, p * p + p, ... while j <= N:
        composite[j] = true
the primes are the x >= 2 with composite[x] false
```

**2 details make it fast, and both are about p · p.**

- **The inner loop starts at p · p, not at 2p.** Take p = 7. Its multiples 14, 21, 28, 35 and 42 are 7 times 2, 3, 4, 5 and 6, so each one has a prime factor smaller than 7, and that smaller prime already crossed it off. The first multiple of 7 that nothing crossed yet is 7 · 7 = 49.
- **The outer loop stops once p · p > N.** A composite x ≤ N has 2 factors, and the smaller one is at most √x. So it has a prime factor ≤ √N, and a prime ≤ √N already crossed it off. Primes above √N have nothing left to do.

Write `p * p` in 64-bit, `long long` in C++ and `long` in Java. For N = 10^7 the values stay small, but the same loop with N close to 2^31 overflows `int` at p = 46341, and then the stop test is garbage.

**The cost: about N log log N.** Prime p crosses about N / p numbers, so the total is N · (1/2 + 1/3 + 1/5 + 1/7 + ...), a sum over primes only. That sum grows like ln ln N, which is tiny: about 2.8 for N = 10^7. Worked example 1 counts it: the sieve to 10^7 crosses 22850051 times, 2.28 per number. A loop that started at 2p would cross 29465738 times. Either way it is a few times N, a fraction of a second in C++ or Java.

**Memory.** You need 1 flag per number. In C++, `vector<char>` takes 1 byte per number, so 10^7 numbers take 10 MB. `vector<bool>` packs 8 flags into a byte, 1.25 MB, and is a little slower per access but friendlier to the cache; both are fine. In Java, `boolean[]` takes 1 byte per number. An `int` array of 10^7 entries takes 40 MB, so think before you keep 3 such arrays.

**Primes up to n, for many n.** Once the flags are ready, build `cnt[x]`, the number of primes ≤ x, with 1 pass: `cnt[x] = cnt[x - 1] + (x is prime)`. Then "how many primes are ≤ n" is `cnt[n]`, and "how many primes are in [l, r]" is `cnt[r] - cnt[l - 1]`, the pattern from the prefix sums chapter. 1 is not a prime: start the count at x = 2.

**The smallest-prime-factor sieve.** Store more than a flag. Let `spf[x]` be the smallest prime that divides x. The same loop fills it: when prime p reaches j and `spf[j]` is still 0, set `spf[j] = p`. Because the primes come in increasing order, the first one to reach j is the smallest. Every x that no prime reached is itself prime, so set `spf[x] = x`.

Now **factorization is a walk**: x = 24 has `spf` 2, so divide: 12. `spf[12]` = 2: 6. `spf[6]` = 2: 3. `spf[3]` = 3: 1. So 24 = 2^3 · 3. Every step divides x by at least 2, so a number up to 10^6 needs at most 19 steps, since 2^20 > 10^6. With 10^5 queries that is under 2 · 10^6 steps, against up to 10^8 for trial division per query. The cost is memory: `spf` is an `int` array, 4 MB for 10^6 and 40 MB for 10^7.

**Worked example 1** sieves to 10^7, prints the number of primes up to 10, 100, ..., 10^7 (4, 25, 168, 1229, 9592, 78498 and 664579) and the primes between 10^6 and 2 · 10^6 from the prefix counts, and compares the 2 starting points.

**The multiples walk: a value for every x.** The sieve has a twin idea that does not need primes. Instead of asking "what divides x?" for every x, turn it around and ask "which x does d divide?". The answer is d, 2d, 3d, and so on. So:

```
for d = 1 to N:
    for j = d, 2d, 3d, ... while j <= N:
        cnt[j] += 1          (d is a divisor of j)
        sum[j] += d
```

After this, `cnt[x]` is d(x), the number of divisors of x, and `sum[x]` is σ(x), their sum, for **every** x ≤ N at once. The work is N/1 + N/2 + ... + N/N, about N ln N: for N = 10^6 it is 13970034 steps. You saw this harmonic sum in stage S3. Checking each x on its own up to √x would cost about 6.7 · 10^8.

The same walk over **primes only** gives Euler's φ(x), the count of numbers from 1 to x that share no factor with x. Start with `phi[x] = x`. For every prime p, and every multiple j of p, do `phi[j] -= phi[j] / p`: 1 part in p of the numbers up to j are multiples of p, and they are removed. The order of the primes does not matter, and the division is always exact. This walk is N/2 + N/3 + N/5 + ..., about N ln ln N, 2853708 steps for N = 10^6.

> **Note:** σ(x) is bigger than x. For x ≤ 10^6 the largest σ is a few million, so `int` would do, but sums of σ, sums of d over a range, or σ for x up to 10^7 and beyond grow fast. Use `long long` or `long` for sums, and you never have to check.

**Worked example 2** builds `spf`, d, σ and φ for every x up to 10^6, prints them for 8 numbers, finds the x with the most divisors (720720, with 240), and checks every one of the 10^6 values against the formulas from its factorization in section 4. The count of disagreements it prints is 0.
