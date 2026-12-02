## Problem

**Given `q` numbers, each up to 10^12, print for each one its number of divisors and its prime factorization `p1^e1 p2^e2 ...` in increasing order of the primes.**

```
Input:
4
360
97
1
91

Output:
24 2^3 3^2 5^1
2 97^1
1
4 7^1 13^1
```

360 = 2^3 · 3^2 · 5, so it has (3 + 1) · (2 + 1) · (1 + 1) = 24 divisors. 97 is a prime: 2 divisors. 1 has 1 divisor and no prime factor. 91 = 7 · 13 has 2 · 2 = 4 divisors.

## Understand The Problem

Let's not jump to code. First let's be clear what each line must contain, and why the numbers are as large as 10^12.

Every whole number `x ≥ 2` can be written in exactly 1 way as a product of primes, `x = p1^e1 · p2^e2 · ... · pk^ek` with `p1 < p2 < ... < pk`. That is its **prime factorization**. A divisor of `x` picks, for each prime, an exponent from 0 to `e_i`. There are `e_i + 1` choices per prime, and the choices are independent, so the **number of divisors** is `(e1 + 1) · (e2 + 1) · ... · (ek + 1)`.

The details that decide the output:

- **Every exponent is printed,** even 1: `5^1`, not `5`.
- **The primes go in increasing order.**
- **`x = 1` is special.** It has no prime factor and 1 divisor, so its line is just `1`.
- **The count comes first,** then the factors, all separated by single spaces.

The shape of the solution, before we know it:

```
sieve primes once -> for each x: divide out each prime, count exponents -> what is left -> print count and factors
```

> **Note:** When a problem has many queries on numbers up to some `X`, ask "what can I prepare once that every query uses?" Here it is the list of primes up to sqrt(`X`). A one-time cost that makes every query cheaper is the main idea of this whole chapter.

### Questions about the input

- How many numbers? **From 1 to 200.**
- How large is a number? **From 1 to 10^12.** That needs a 64-bit type: `long long` in C++, `long` in Java. An `int` stops near 2.1 · 10^9.
- Can `x` be 1? **Yes,** and it prints `1`.
- Can `x` be a prime near 10^12? **Yes.** That is the slowest case, because nothing divides it.

### Questions about the output

- Is there always an answer? **Yes.** Every `x ≥ 1` has a factorization.
- How large is the divisor count? **At most 6720** for `x ≤ 10^12` (the number 963761198400 reaches it), so an `int` is enough for it.
- Can several outputs be right? **No.** The order and the `^e` format are fixed.

Short questions, but they fix the types, the special case `x = 1` and the cost we must plan for.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `360, 97, 1, 91` → `24 2^3 3^2 5^1`, `2 97^1`, `1`, `4 7^1 13^1`.

**Why this example?** It has a number with several small primes (360), a prime (97), the special 1, and a number whose second prime (13) is only found as "what is left" (91). Every branch of the code runs on it.

**Example 2:** `999999999989, 999962000357, 1000000000000` → `2 999999999989^1`, `4 999979^1 999983^1`, `169 2^12 5^12`.

**Why this example?** These are the hard ones. 999999999989 is a prime just below 10^12, so we must try every possible divisor up to 10^6 before we know it. 999962000357 is `999979 · 999983`, 2 primes just below 10^6, found only near the very end of the prime list. 10^12 itself has a big exponent.

**Example 3:** `963761198400, 549755813888, 999999000001` → `6720 2^6 3^4 5^2 7^1 11^1 13^1 17^1 19^1 23^1`, `40 2^39`, `2 999999000001^1`.

**Why this example?** It shows the largest divisor count, 6720, so the count fits easily in an `int`. 2^39 shows an exponent far above 9 (print `39`, not 1 digit). And 999999000001 is another prime near 10^12.

Let's start from index 0 on Example 1, using the primes up to sqrt(`x`):

- `x = 360`: sqrt(360) is about 18.97, so the candidate primes are 2, 3, 5, 7, 11, 13 and 17. 2 divides 3 times (360 → 180 → 90 → 45), so `2^3` and the count becomes `1 · 4 = 4`. 3 divides twice (45 → 15 → 5), so `3^2` and `4 · 3 = 12`. 5 divides once (5 → 1), so `5^1` and `12 · 2 = 24`. 7, 11, 13 and 17 do not divide. Nothing is left. Line: `24 2^3 3^2 5^1`.
- `x = 97`: sqrt(97) is about 9.85, so the candidates are 2, 3, 5 and 7. None divides. What is left is 97 itself, so `97^1` and the count is 2.
- `x = 1`: no candidates, nothing left. Line: `1`.
- `x = 91`: candidates 2, 3, 5, 7 (sqrt(91) is about 9.54). 7 divides once, leaving 13, so `7^1` and count 2. Then 13 is left, so `13^1` and count 4.

Observations:

- **A composite number has a prime factor up to its square root.** If `x = a · b` with `2 ≤ a ≤ b`, then `a · a ≤ a · b = x`, so `a ≤ sqrt(x)`. So we only ever try divisors up to sqrt(`x`) ≤ 10^6.
- **Only primes need to be tried.** If a composite `c` divides `x`, its prime factors divide `x` too, and they are smaller, so they were tried first and already divided out. By the time we reach `c`, it can no longer divide.
- **What is left is 1 or a single prime.** After dividing out every prime up to sqrt(`x`), every remaining prime factor is above sqrt(`x`). 2 of them would multiply to more than `x`, so there is at most 1, with exponent 1.
- **The count is a product.** Each prime with exponent `e` multiplies it by `e + 1`; the leftover prime multiplies it by 2.

### Brute force

The plain way is trial division by every integer:

```
for each x:
    count = 1
    for d = 2, 3, 4, ... while d * d <= x:
        e = 0
        while x % d == 0: x = x / d, e = e + 1
        if e > 0: print d^e, count = count * (e + 1)
    if x > 1: print x^1, count = count * 2
```

It is correct by the observations: every `d` that divides here is a prime, because its smaller prime factors were divided out earlier. For 1 number this is exactly the S1 problem `count-divisors-fast` and the S2 problem `largest-prime-factor`, where 1 or 5 numbers are given and up to 10^6 steps each are fine.

The trouble is the count of numbers. For a prime near 10^12, the loop runs `d` up to 10^6: **10^6 divisions for 1 number**. With 200 such numbers that is **2 · 10^8 divisions** of 64-bit numbers. In C++ that takes about 0.7 seconds on its own; in Python, at roughly 10^7 simple steps per second, it is about 20 seconds. Most of those divisions are wasted on numbers like 4, 6, 9, 10, which can never divide at that point.

> **Note:** Count how many of the trial divisors are useful. Up to 10^6 there are only 78498 primes, about 1 in 13 numbers. Trying only primes removes 92% of the work, and the list of primes costs 1 sieve, shared by every query.

### Optimal

**Step 1: sieve the primes up to sqrt(max x) once.** With `x ≤ 10^12` that is at most 10^6. The sieve of Eratosthenes marks every number as "maybe prime", then, for each `i` that is still marked, crosses out `i · i, i · i + i, i · i + 2i, ...` (numbers below `i · i` with a factor `i` were already crossed out by a smaller prime). What stays marked is prime. It does about `N log log N` steps, a few million for `N = 10^6`.

**Step 2: for each x, try only the sieved primes `p` with `p · p ≤ x`.** For each `p` that divides, divide it out completely, count the exponent `e`, print `p^e` and multiply the count by `e + 1`.

**Step 3: the leftover.** If what remains is above 1, it is 1 prime: print it as `^1` and multiply the count by 2.

Let's walk the second number of Example 2, `x = 999962000357`. sqrt(`x`) is about 999981, so we try the primes up to 999979 (the next prime, 999983, is above the square root). The primes 2, 3, 5, ... do not divide, until `p = 999979`: `999962000357 / 999979 = 999983`, exactly, and 999979 does not divide 999983. So we print `999979^1` and the count is 2. The prime list ends. What is left, 999983, is above 1, so we print `999983^1` and the count is 4. Line: `4 999979^1 999983^1`.

That number was found by about 78497 trial divisions. The brute force would have done about 10^6.

**Why is it correct?** The sieve gives exactly the primes up to sqrt(max x). For a given `x`, every prime factor up to sqrt(`x`) is in that list, and we divide each one out completely, in increasing order, so the printed exponents are exact and the order is right. What is left has only prime factors above sqrt(`x`), and at most 1 of them, so it is 1 prime with exponent 1, and it is larger than every prime printed before it. The count multiplies `(e + 1)` over all primes, which is the divisor formula.

Now the tempting wrong turns.

The first is to forget the leftover. The loop over primes looks complete, and on 360 it prints the right line. **But this gives the wrong answer!** On 97 nothing in the loop divides, and the line becomes `1`, as if 97 had 1 divisor. On 91 it prints `2 7^1` and loses 13. The lesson: after trial division up to sqrt(`x`), **always check what is left**. It is the 1 prime factor that the loop cannot see.

The second is to print the leftover but not count it. The code adds `13^1` to the line and forgets `count = count * 2`, so 97 prints `1 97^1`. The factor list and the count must be updated together, at the same place.

The third is a sieve that is too small. "Primes up to 10^5 should be plenty" sounds reasonable, and most random numbers come out right. But 999962000357 = 999979 · 999983 has both primes above 10^5. With the short sieve no prime divides, the leftover is the whole number, and it is printed as a prime: `2 999962000357^1`. The sieve must reach sqrt(10^12) = 10^6, because that is exactly where the square-root argument needs it.

There is also a small speed-up: you can stop when `p · p` passes the **remaining** value, not the original `x`. For 2^39, the remaining value becomes 1 after the prime 2, and the loop stops at once. Both versions give the same output. Our programs stop at sqrt of the original `x`, because then the leftover rule is the simplest to state, and the worst case (a large prime) costs the same either way.

**C++: sieve once, then divide by the primes up to sqrt(x).**

```cpp
vector<char> isP(lim + 1, 1);
isP[0] = isP[1] = 0;
for (long long i = 2; i * i <= lim; i++)
    if (isP[i])
        for (long long j = i * i; j <= lim; j += i) isP[j] = 0;
vector<long long> primes;
for (long long i = 2; i <= lim; i++) if (isP[i]) primes.push_back(i);
for (long long x : xs) {
    long long orig = x, d = 1;
    string parts;
    for (long long p : primes) {
        if (p * p > orig) break;
        if (x % p != 0) continue;
        int e = 0;
        while (x % p == 0) { x /= p; e++; }
        parts += " " + to_string(p) + "^" + to_string(e);
        d *= e + 1;
    }
    if (x > 1) { parts += " " + to_string(x) + "^1"; d *= 2; }
    cout << d << parts << "\n";
}
```

Here `lim` is the integer square root of the largest `x`, at most 10^6. `p` is a `long long`, so `p * p` (up to 10^12) does not overflow. The sieve loop uses `i * i <= lim` in 64 bits for the same reason.

**Java: the same with `long`.**

```java
boolean[] composite = new boolean[lim + 1];
int[] primes = new int[lim + 1];
int cnt = 0;
for (int i = 2; i <= lim; i++) {
    if (composite[i]) continue;
    primes[cnt++] = i;
    for (long j = (long) i * i; j <= lim; j += i) composite[(int) j] = true;
}
for (long x : xs) {
    long orig = x, d = 1;
    StringBuilder parts = new StringBuilder();
    for (int k = 0; k < cnt; k++) {
        long p = primes[k];
        if (p * p > orig) break;
        if (x % p != 0) continue;
        int e = 0;
        while (x % p == 0) { x /= p; e++; }
        parts.append(' ').append(p).append('^').append(e);
        d *= e + 1;
    }
    if (x > 1) { parts.append(' ').append(x).append("^1"); d *= 2; }
    out.append(d).append(parts).append('\n');
}
```

`(long) i * i` matters: with `int i` near 10^6, `i * i` in `int` overflows before the comparison. A `boolean[]` of 10^6 entries is about 1 MB.

## Writing The Solution

If the 3 steps are clear, this part is short. Sanity checks first:

- Does the sieve reach the integer square root of the largest `x`, and is `i * i` computed in 64 bits?
- Is `x` read as a 64-bit number?
- Is each prime divided out completely before moving on?
- After the loop, is a leftover above 1 printed as `^1` **and** counted with `× 2`?
- Does `x = 1` print only `1`?

[[code-tabs]]

All 5 programs sieve once up to the square root of the largest number, then try the sieved primes up to sqrt(`x`) for every query. The Python program filters the candidate primes with 1 list comprehension (`[p for p in primes[:k] if x % p == 0]`), which runs much faster than a hand-written loop with a `break`; the worst test (200 primes near 10^12) then takes well under its limit. We kept `q ≤ 200` for exactly this reason: 200 numbers times 78498 primes is about 1.6 · 10^7 divisions, which plain Python can finish in time. JavaScript numbers are exact up to 2^53, so `x ≤ 10^12` and `x % p` are exact without `BigInt`.

## Testing / Reflection

Let's run the code on Example 1 and watch each prime be divided out and counted.

[[visual:factor-dry-run]]

360 is broken into 2^3, 3^2 and 5^1, giving 4 · 3 · 2 = 24. 97 has no small factor, so it is the leftover itself. 1 prints `1`. 91 gives 7^1 from the list and 13^1 as the leftover.

**Time complexity:** O(S log log S + q · π(S)), where `S` = sqrt(max x) ≤ 10^6 and π(S) = 78498 is the number of primes up to `S`. The sieve is a few million steps, and the queries are at most 200 · 78498, about 1.6 · 10^7 divisions, against 2 · 10^8 for the brute force.

**Space complexity:** O(S) for the sieve and the prime list, about 1 MB.

Interesting observations:

- **The square root bound has 2 uses:** it limits the trial divisors, and it proves that the leftover is a single prime.
- **Primes are about 1 in 13 numbers up to 10^6.** Trying only them is a 12-fold saving that pays off only when there are many queries, because the sieve itself costs about as much as 1 brute-force query.
- **The divisor count needs only the exponents,** not the primes: `(e1 + 1) · (e2 + 1) · ...`.
- **The worst inputs are primes and products of 2 primes near 10^6,** because nothing divides until the very end of the list.
- **1 needs its own line format,** since it has no factors.

How we tested it:

- Every small test was checked against the brute force that divides by every integer.
- 200 primes near 10^12 are the slowest case for every program.
- Products of 2 primes, the smaller one between 3 · 10^5 and 10^6, catch a sieve that stops at 10^5.
- A small number times a prime above 10^6 leaves a large leftover, which catches a missing leftover and a leftover that is not counted.
- Prime squares like 999983^2 = 999966000289 check that a large prime can have exponent 2 and is found in the list, not as a leftover.
- 1, 2, 2^31 - 1, 2^31, 2^32 and 10^12 cover the edges and the 64-bit type.

Common mistakes:

- Forgetting the leftover prime, or forgetting to multiply the count by 2 for it.
- A sieve smaller than 10^6.
- `i * i` or `p * p` in 32 bits.
- Printing `5` instead of `5^1`, or the primes out of order.
- Printing a trailing space, or `0`, for `x = 1`.
- Trying every integer instead of every prime: correct, but 12 times slower.

Related problems in this chapter: `spf-factor-lines` (numbers up to 10^6 factorized in O(log x) with a smallest-prime-factor sieve), `divisor-count-and-sum` (d(x) and σ(x) for every `x` up to 10^6 at once) and `segmented-prime-count` (the same primes up to 10^6 used to sieve a window of numbers near 10^12).

Interview follow-ups:

- **What if `x` goes up to 10^18?** Then sqrt(`x`) is 10^9 and trial division is too slow. You need a fast primality test (Miller–Rabin) and a factoring method like Pollard's rho, a later topic.
- **What if there are 10^5 numbers, each up to 10^6?** Then build a smallest-prime-factor sieve up to 10^6 and factorize each number in O(log x) steps, as in `spf-factor-lines`.
- **How do you get the sum of divisors too?** Each prime power contributes `1 + p + p^2 + ... + p^e`, and the sum of divisors is the product of those, the same way as the count.
- **Can you list all divisors?** Yes: combine the exponents of each prime in every way, at most 6720 divisors for `x ≤ 10^12`.

**Revision card:** sieve primes up to sqrt(max x) ≤ 10^6 once; for each `x`, divide by sieved `p` with `p · p ≤ x`, count `e`, `d *= e + 1`; a leftover above 1 is 1 prime: `^1`, `d *= 2`; `x = 1` prints `1`.

**When the same kind of question comes many times, prepare the primes once, try only them up to the square root, and never forget the 1 big prime that can be left over.**
