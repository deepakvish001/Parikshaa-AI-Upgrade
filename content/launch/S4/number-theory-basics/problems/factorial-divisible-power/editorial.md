## Problem

**Answer `q` orders. For each order `(n, m)`, with `n` up to `10^18` and `m` up to `10^12`, print the largest `k` such that `m^k` divides `n! = 1 · 2 · ... · n`.**

```
Input:
3
10 12
25 10
6 7

Output:
4
6
0
```

`12^4` divides `10!` but `12^5` does not, so the shop can pack 4 exact levels. `10^6` divides `25!` (that is why `25!` ends in 6 zeros). And `7` does not divide `6!` at all, so not even 1 level works: 0.

## Understand The Problem

Let's not jump to code. The story has boxes and crates, but the question is pure number theory: **how many times can `m` be divided out of `n!`?**

Level 1 packs `m` laddoos per box, so it works when `m` divides `n!`. Then there are `n! / m` boxes, and level 2 works when `m` divides that, which means `m^2` divides `n!`. In general, `k` levels work exactly when `m^k` divides `n!`. We want the largest such `k`.

The first thing to notice is that **`n!` is far too big to compute.** `20!` already passes `2 · 10^18`, the edge of 64 bits. `1000!` has 2568 digits. `10^18!` has more digits than there are atoms on Earth. So we can never hold `n!` and divide it. We must reason about `n!` without building it.

The second thing to notice: **divisibility is about primes.** Write `m` as a product of primes, `m = p1^e1 · p2^e2 · ...`. Then `m^k = p1^(k·e1) · p2^(k·e2) · ...`, and `m^k` divides `n!` exactly when `n!` has at least `k · e1` factors `p1`, at least `k · e2` factors `p2`, and so on. So the whole question breaks into: **for each prime `p` of `m`, how many factors `p` does `n!` have?**

> **Note:** This is the same question as "how many zeros are at the end of `n!`", which you may have met for `m = 10`. There, `10 = 2 · 5`, and the answer is the number of factors 5, because 5 is rarer than 2. Here `m` is any number up to `10^12`, so we must handle every prime of `m` and every exponent, and we cannot assume which prime runs out first.

The shape of the solution, before we know it:

```
sieve the primes up to 10^6 once -> for each order: factorize m, count each prime inside n!, take the minimum -> print q lines
```

### Questions about the input

- How many orders? **From 1 to 100.**
- How big is `n`? **From 1 to `10^18`.** It fits in a signed 64-bit number (`long long` in C++, `long` in Java), but not in an `int`. In JavaScript it is past `2^53`, so it needs `BigInt`.
- How big is `m`? **From 2 to `10^12`.** Never 1, so the answer is never "infinite".
- Can `m` be a prime? **Yes,** even a prime close to `10^12`. Can `m` be a power like `2^39`? **Yes.**

### Questions about the output

- How many lines? **1 per order.**
- Can the answer be 0? **Yes.** For example when `m` has a prime factor bigger than `n`, because no number from 1 to `n` contains that prime.
- How big can the answer get? For `m = 2` and `n = 10^18` it is `999999999999999976`, just below `10^18`. **That needs 64 bits.** It still fits in a signed 64-bit number, which goes up to about `9.22 · 10^18`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few orders by hand.

**Example 1:** `n = 10`, `m = 12` → `4`.

**Why this example?** `12 = 2^2 · 3` has 2 different primes, and one of them appears twice. So it shows both ideas at once: count each prime, and divide by its exponent.

**Example 2:** `n = 25`, `m = 10` → `6`.

**Why this example?** It is the trailing zeros problem in disguise: `25!` ends in 6 zeros. The prime 5 decides, and `25 = 5^2` brings 2 factors 5 at once, which is the reason the formula has more than 1 term.

**Example 3:** `n = 6`, `m = 7` → `0`.

**Why this example?** `m` is a prime bigger than `n`. None of `1, 2, ..., 6` contains a 7, so `7` does not divide `6!`. The answer 0 is allowed, and a solution must not print something like "infinity" here.

**Example 4:** `n = 10`, `m = 1024` → `0`, and `n = 100`, `m = 360` → `24`.

**Why this example?** `1024 = 2^10` needs 10 factors 2 for a single level, and `10!` has only 8, so the exponent can make the answer 0 even when the prime is present. `360 = 2^3 · 3^2 · 5` has 3 primes, and the one that decides is not the largest one alone: 3 and 5 tie.

Let's start from `i = 1` and count the factors 2 in `10!` by hand. We look at each number from 1 to 10 and write how many times 2 divides it:

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| factors 2 in i | 0 | 1 | 0 | 2 | 0 | 1 | 0 | 3 | 0 | 1 |

The total is `1 + 2 + 1 + 3 + 1 = 8`. So `10! = 2^8 · (an odd number)`. The same for 3: the numbers 3, 6, 9 contain 3, and 9 contains it twice, so `1 + 1 + 2 = 4` factors 3.

Now Example 1: `12 = 2^2 · 3`. 1 level needs 2 factors 2 and 1 factor 3. With 8 factors 2 we can make `8 / 2 = 4` levels' worth of the `2^2` part. With 4 factors 3 we can make `4 / 1 = 4` levels' worth of the 3 part. Both allow 4, so the answer is `min(4, 4) = 4`.

Let's count the same 8 in a smarter way. Look at the table by "layers":

- Every even number gives at least 1 factor 2. There are `10 / 2 = 5` of them: 2, 4, 6, 8, 10.
- Every multiple of 4 gives 1 more. There are `10 / 4 = 2`: 4 and 8.
- Every multiple of 8 gives 1 more again. There is `10 / 8 = 1`: 8.
- Multiples of 16: `10 / 16 = 0`. We stop.

`5 + 2 + 1 = 8`. Same answer, and we never looked at a single number by itself.

Observations:

- **The answer is a minimum over the primes of `m`.** For each `p^e` in `m`, the part `p^e` can be repeated `c_p / e` times, rounded down, where `c_p` is the number of factors `p` in `n!`. The prime that allows the fewest repeats decides.
- **`c_p = n / p + n / p^2 + n / p^3 + ...`** This is **Legendre's formula**. A number with exactly `t` factors `p` is a multiple of `p`, `p^2`, ..., `p^t`, so it is counted once in each of the first `t` terms: `t` times in all, which is exactly its share.
- **The terms shrink fast.** Each term is about `p` times smaller than the one before. For `p = 2` and `n = 10^18` there are about 60 terms; for a large `p` there are only a few.
- **A prime of `m` bigger than `n` gives `c_p = 0`.** Then the answer is 0.

**A wrong turn first.** For trailing zeros we learned "count the factors 5, because 2 is always more common". Someone carries this over: "use only the largest prime of `m`; the smaller primes are always more common". For `m = 10` that is right. But take `n = 10` and `m = 3072 = 2^10 · 3`. The largest prime is 3, and `10!` has 4 factors 3, so the habit says 4. **But this gives the wrong answer!** 1 level needs `2^10`, and `10!` has only 8 factors 2. The answer is 0. **Lesson: a smaller prime is more common in `n!`, but `m` may ask for it many more times. Always compare `c_p / e` for every prime of `m`.**

**A second wrong turn.** Someone writes Legendre's formula by building the powers:

```
pk = p
while pk <= n:
    count += n / pk
    pk = pk * p
```

It looks perfect, and in Python it is. In C++ and Java it hides an overflow. Take `n = 10^18` and the prime `p = 999983`. Then `p^3 = 999949000866995087`, still below `10^18`, so the loop adds that term and computes `p^4`, which is about `10^24`. A signed 64-bit number only goes up to about `9.22 · 10^18`, so `p^4` wraps around to some garbage value. If the garbage is positive and at most `n`, the loop adds another wrong term; if it is negative, `n / pk` is negative. For example, with `p = 999907` the Java version prints `1000094008815` instead of `1000094008836`. In C++ the overflow is undefined behaviour, which is even worse. **Lesson: never build `p^i` to compare it with `n`. Divide `n` instead: `t = n / p`, then `t = t / p`, and so on. The numbers only get smaller, so nothing can overflow.**

### Brute force

The plain way follows the first table: for each prime `p` of `m`, walk the multiples of `p` up to `n` and count the factors `p` in each.

```
for each order (n, m):
    factorize m into primes p with exponents e
    best = infinity
    for each (p, e):
        c = 0
        for i = p, 2p, 3p, ... up to n:
            v = i
            while v % p == 0: v = v / p; c = c + 1
        best = min(best, c / e)
    print best
```

It is clearly correct: it counts exactly the factors `p` in `1 · 2 · ... · n`, number by number. An even plainer check for tiny `n` is to build `n!` as a big integer (Python can) and divide by `m` while it divides; our checker does that for `n` up to 2000.

How slow is the walk? For `p = 2` it visits `n / 2` numbers. With `n = 10^18` that is `5 · 10^17` numbers for a single order. At `10^9` steps per second that is more than 15 years. Even `n = 10^9` would be too slow for 100 orders.

Where is the waste? The walk looks at every multiple of `p` separately, but we only need how many multiples there are, how many multiples of `p^2`, and so on. Each of those is a single division.

### Optimal

The solution has 3 steps: factorize `m`, count each prime inside `n!` with Legendre's formula, and take the minimum.

**Step 1: the primes up to `10^6`, once.** To factorize `m ≤ 10^12` by trial division, we only need to try divisors up to `√m ≤ 10^6`. And we only need to try **primes**: if a composite number like 6 divides what is left of `m`, then 2 and 3 already divided it earlier and were removed, so 6 cannot divide it any more. A sieve of Eratosthenes finds all primes up to `10^6` once, at the start. There are 78498 of them.

**Why does the sieve matter here?** With 100 orders, trying every number up to `10^6` costs `100 · 10^6 = 10^8` divisions. Trying only the primes costs at most `100 · 78498`, about `7.8 · 10^6`, 12 times fewer. In C++ both are fast enough. In Python, `10^8` divisions take far more than the 3 second limit, while `7.8 · 10^6` take well under 1 second. Sieving once and reusing the primes for every order is the habit that scales.

**Step 2: factorize `m`.** Keep `x = m`. For each sieved prime `p` with `p · p ≤ x`: if `p` divides `x`, divide it out as many times as it goes and count that exponent `e`. When the loop stops, if `x > 1`, **the leftover `x` is a prime**, with exponent 1. Why? If the leftover were composite, it would have a prime factor at most `√x`, and the loop would have found it. This leftover can be above `10^6`: for `m = 999999999989`, a prime, the loop finds nothing and the leftover is `m` itself. Forgetting the leftover is the most common bug here.

**Step 3: Legendre's formula by division.** For a prime `p`:

```
count = 0
t = n
while t > 0:
    t = t / p
    count = count + t
```

The first pass gives `n / p`, the second `(n / p) / p = n / p^2`, the third `n / p^3`, and so on. (Dividing by `p` twice in a row, rounding down each time, gives the same as dividing by `p^2` once.) `t` only shrinks, so there is no overflow, and the loop runs about `log_p(n)` times.

**Step 4: combine.** The answer is the minimum, over the primes `p^e` of `m`, of `count / e`, rounded down.

Let's walk Example 2, `n = 25`, `m = 10`:

- Factorize: `p = 2` divides 10 once, `x = 5`. Next `p = 3`: `3 · 3 = 9 > 5`, stop. The leftover `x = 5 > 1` is a prime. So `10 = 2^1 · 5^1`.
- `p = 2`: `t = 25 → 12 → 6 → 3 → 1 → 0`, `count = 12 + 6 + 3 + 1 = 22`. `22 / 1 = 22`.
- `p = 5`: `t = 25 → 5 → 1 → 0`, `count = 5 + 1 = 6`. `6 / 1 = 6`.
- Answer: `min(22, 6) = 6`.

Notice that 5 was found as the leftover, not by the loop, because the loop stopped at `3 · 3 > 5`. A solution without the leftover step would see only the prime 2 and print 22.

Example 1, `n = 10`, `m = 12`: the loop finds `2^2` (`x = 3`), then `3 · 3 > 3` stops it, and the leftover 3 is a prime. `count_2 = 5 + 2 + 1 = 8`, `8 / 2 = 4`; `count_3 = 3 + 1 = 4`, `4 / 1 = 4`. Answer 4.

Example 3, `n = 6`, `m = 7`: the loop tries 2 (`2 · 2 ≤ 7`, no) and stops at 3. The leftover 7 is a prime. `t = 6 → 0`, `count = 0`. Answer 0.

**C++.**

```cpp
long long powerInFactorial(long long n, long long p) {
    long long count = 0;
    while (n > 0) {
        n /= p;
        count += n;
    }
    return count;
}
// for each order (n, m):
long long x = m, best = -1;
for (int p : primes) {
    if ((long long)p * p > x) break;
    if (x % p == 0) {
        int e = 0;
        while (x % p == 0) { x /= p; e++; }
        long long c = powerInFactorial(n, p) / e;
        if (best == -1 || c < best) best = c;
    }
}
if (x > 1) {
    long long c = powerInFactorial(n, x);
    if (best == -1 || c < best) best = c;
}
```

`(long long)p * p` matters: `p` is an `int` up to `10^6`, and `p * p` in `int` would pass `2^31 - 1` for `p` above 46340. The helper is named `powerInFactorial`, not `legendre`: with `using namespace std`, C++17 already has a function `std::legendre` (a polynomial from the maths library), and a second function with that name makes the call ambiguous. `best = -1` means "no prime seen yet"; since `m ≥ 2`, at least 1 prime is always found, so -1 is never printed.

**Java.**

```java
static long powerInFactorial(long n, long p) {
    long count = 0;
    while (n > 0) {
        n /= p;
        count += n;
    }
    return count;
}
// for each order (n, m):
long x = m, best = -1;
for (int k = 0; k < pc; k++) {
    long p = primes[k];
    if (p * p > x) break;
    if (x % p == 0) {
        int e = 0;
        while (x % p == 0) { x /= p; e++; }
        long c = powerInFactorial(n, p) / e;
        if (best == -1 || c < best) best = c;
    }
}
if (x > 1) {
    long c = powerInFactorial(n, x);
    if (best == -1 || c < best) best = c;
}
```

In Java the prime is copied into a `long p` first, so `p * p` is computed in 64 bits. The sieve is a `boolean[]` of size `10^6 + 1`, about 1 MB.

**Why is it correct?** By unique factorization, `m^k` divides `n!` if and only if, for every prime `p` with exponent `e` in `m`, the exponent of `p` in `n!` is at least `k · e`. That is `k ≤ c_p / e` for every `p`, so the largest `k` is the minimum of `c_p / e`, rounded down. Legendre's formula gives `c_p` exactly, because every number `i ≤ n` with `t` factors `p` is counted once in each of `n / p, n / p^2, ..., n / p^t` and in no later term. The factorization step finds every prime of `m`: those up to `√x` by the loop, and the single one above by the leftover.

**Complexity boxes.** The walk over multiples is `O(n / p)` per prime, hopeless for `n = 10^18`. Legendre's formula is `O(log n)` per prime. Factorizing is the expensive part: up to 78498 tries per order, when `m` is a large prime or a product of 2 primes near `10^6`. So the whole solution is the sieve, about `10^6` steps once, plus about `8 · 10^4` per order.

## Writing The Solution

If the 3 steps are clear, the code is short. Sanity checks first:

- Is the sieve built once, before the orders, and does it reach `10^6`?
- Does the factorization loop stop at `p · p > x`, computed in 64 bits?
- After the loop, is the leftover `x > 1` used as a prime?
- Is Legendre's formula computed by dividing `t`, never by building `p^i`?
- Is each count divided by the exponent `e` of its prime?
- Is the answer the minimum over all primes, not the largest prime's count?
- Are `n`, the counts and the answer 64-bit?

**What the leftover bug looks like.** Without the leftover step, Example 1 still looks fine: `12 = 2^2 · 3`, the loop stops at `3 · 3 > 3`, and only `2^2` is used, so the answer is `8 / 2 = 4`, which happens to be right. Example 2 then fails: only 2 is used and the answer is 22 instead of 6. And for a prime `m` like 7 the loop finds nothing at all. This shows why a single sample is not enough: a bug can hide behind a lucky tie.

**What the largest-prime bug looks like.** On every sample of this problem it gives the right answer, because there the largest prime really does decide or ties. It fails on `n = 12`, `m = 3072 = 2^10 · 3`: `12!` has 10 factors 2, enough for 1 level, and 5 factors 3, enough for 5. The correct answer is 1, the habit prints 5. Our hidden tests have a whole group of such `m = 2^a · (small odd number)`.

**Test it against the brute force.** For `n` up to 2000, Python can build `n!` exactly and divide it by `m` again and again. Comparing that with the fast solution on thousands of random `(n, m)` catches the leftover bug, the missing division by `e`, and the largest-prime habit in seconds. The overflow in `p^i` needs `n` near `10^18` on purpose, which is why the hidden tests include primes just below `10^6` with such `n`.

**About speed in Python.** The sieve uses `bytearray` slices: `is_p[i * i::i] = bytes(...)` crosses out all multiples of `i` in 1 step done in C, so sieving `10^6` takes well under 0.1 seconds. The factorization loop keeps `r = isqrt(x)` and compares `p > r`, which is cheaper than computing `p * p` each time, and refreshes `r` only when `x` changes.

[[code-tabs]]

The C++ and Java code match: sieve once, then for each order factorize `m` with the primes, use the leftover, apply the division form of Legendre's formula and keep the minimum. The C version is the same program with a helper `use_factor` that updates the minimum. JavaScript reads `n` as a `BigInt`, because `10^18` is past `2^53` and a plain number would round it; `m` stays a plain number, since `10^12` is exact.

## Testing / Reflection

Let's run the code on Sample 1. For each order we watch every prime of `m`, its exponent, its count inside `n!` and the running minimum.

[[visual:laddoo-levels-dry-run]]

The first order finds `2^2` with 8 factors (4 copies) and `3^1` with 4 factors (4 copies): 4. The second finds `2^1` with 22 factors and then the leftover `5^1` with 6 factors: 6. The third finds only the leftover prime 7, with 0 factors in `6!`: 0.

**Time complexity:** the sieve is `O(M log log M)` for `M = 10^6`, once. Each order costs at most `π(10^6) = 78498` trial divisions plus `O(log n)` per prime of `m` (at most 11 different primes, since `2 · 3 · 5 · ... · 37`, the product of the first 12 primes, already passes `10^12`). For 100 orders that is under `10^7` steps.

**Space complexity:** `O(M)` for the sieve and the list of primes; `O(1)` per order.

Interesting observations:

- **Huge numbers can be handled through their primes.** We never touch `n!`, only the exponent of each prime inside it.
- **Legendre's formula counts by layers.** Multiples of `p` give 1, multiples of `p^2` give 1 more, and so on. It is the same "count by divisor instead of by number" trick that turns many hard sums into easy ones.
- **Dividing repeatedly is safer than multiplying.** `n / p / p` is the same as `n / p^2`, and it can never overflow.
- **Trial division needs only primes and only up to the square root, plus 1 leftover.** That is why a sieve up to `10^6` covers every `m` up to `10^12`.
- **The bottleneck prime is not always the largest.** It is the one with the smallest `c_p / e`.

How we tested it:

- The brute force, building `n!` as a big integer, checked every test with `n` up to 2000.
- `m` prime and bigger than `n`, `m` a square of a big prime and `n = 1` give the answer 0.
- `m = 2^a · 3` and pure powers like 1024 catch the largest-prime habit and a missing division by `e`.
- `m = 10` and `m = 30` with `n = 100` catch a forgotten leftover prime.
- Primes just below `10^6` with `n` near `10^18` catch the overflow in `p^i`.
- `m` a prime near `10^12`, or a product of 2 primes near `10^6`, make the factorization as slow as it gets, and `n` near `10^18` makes the walk over multiples hopeless.
- `m = 2` and `m = 3` with `n` near `10^18` give answers near `10^18` and `5 · 10^17`.

Common mistakes:

- Forgetting the leftover prime after the trial division loop.
- Using only the largest prime of `m`, the trailing-zeros habit.
- Forgetting to divide the count by the exponent `e`.
- Building `p, p^2, p^3, ...` in 64 bits until it passes `n`, which overflows.
- Computing `p * p` in `int` in the loop condition.
- Trying every number up to `10^6` per order in Python, which is too slow for 100 orders.

Related problems in this chapter: `sieve-primes-factorize-big` (factorizing many numbers up to `10^12` with sieved primes, the same Step 2), `spf-factor-lines` (factorizing numbers up to `10^6` with a smallest-prime-factor sieve) and `divisor-count-sum-to-n` (another "count by divisor" sum over all numbers up to a huge `n`).

Interview follow-ups:

- **What if the question is the number of trailing zeros of `n!` in base `b`?** That is exactly this problem with `m = b`: a zero at the end in base `b` means 1 factor `b`.
- **What if `m` could be up to `10^18`?** Trial division up to `10^9` is too slow. You would need a faster factorization such as Pollard's rho with a Miller–Rabin primality test, which come in a later stage.
- **What if you need the largest `k` with `m^k` dividing `C(n, r)`, a binomial coefficient?** The exponent of `p` in `C(n, r)` is `c_p(n) - c_p(r) - c_p(n - r)`, using Legendre's formula 3 times. The rest is the same.
- **What if there are `10^5` orders but `m ≤ 10^6`?** Then a smallest-prime-factor sieve factorizes each `m` in `O(log m)` steps, and each order costs almost nothing.
- **Is there a closed form for `p = 2`?** Yes: `c_2(n) = n - (the number of 1 bits in n)`. For `n = 10^18`, which has 24 one bits, that gives `999999999999999976`.

**Revision card:** sieve the primes up to `10^6` once; factorize `m` by them and keep the leftover `x > 1` as a prime; for each `p^e`: `c = n / p + n / p^2 + ...` by repeated division; answer = `min(c / e)`; never build `p^i`; 64-bit.

**When a number is too big to build, work with the exponents of its primes; and when you count a prime inside a product of many numbers, count it in layers, dividing, never multiplying.**
