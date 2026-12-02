## Problem

**Given `q` numbers `x` up to 10^6, print each one as a product of prime powers: the terms `p^e` from the smallest prime to the largest, separated by spaces, or `1` when `x = 1`.**

```
Input:
5
12 1 7 45 60

Output:
2^2 3^1
1
7^1
3^2 5^1
2^2 3^1 5^1
```

`12 = 2 · 2 · 3`, so 2 appears twice and 3 once: `2^2 3^1`. The number 1 has no prime factor, so its line is `1`. 7 is prime. `45 = 3 · 3 · 5` and `60 = 2 · 2 · 3 · 5`.

## Understand The Problem

Let's not jump to code. Factorizing 1 number is an S1 task. Here we have up to 10^5 numbers, and the output format is strict, so let's pin down both.

The task, piece by piece:

- **A prime power term** is `p^e`: the prime `p`, a caret, and the exponent `e`, the number of times `p` divides `x`. For `x = 45`, 3 divides it twice (`45 / 3 = 15`, `15 / 3 = 5`, and 5 is not divisible by 3), so the term is `3^2`.
- **Every exponent is written,** even 1. So 7 prints as `7^1`, not `7`.
- **The primes go in increasing order.** `60` is `2^2 3^1 5^1`, never `5^1 3^1 2^2`. This is important: a method that finds the primes in another order must sort them, or the line is wrong.
- **The number 1 prints `1`.** It has no prime factor. An empty line is wrong.
- **1 space between terms,** no space at the end.

The shape of the solution, before we know it:

```
read q and the numbers -> build a table once -> for each x: peel off primes using the table -> print the line
```

> **Note:** When the output has an exact format, write the format down as a short rule list before coding, like the bullets above. Then each rule becomes a check: order, separator, the special value, the line for the empty case.

### Questions about the input

- How many numbers? **From 1 to 10^5.**
- How big is a number? **From 1 to 10^6.** 1 is allowed.
- Sorted? **No,** and they can repeat.

### Questions about the output

- How many terms can a line have? **At most 7.** The smallest number with 8 different primes is `2 · 3 · 5 · 7 · 11 · 13 · 17 · 19 = 9699690`, which is over 10^6. With 7 primes, `510510` is the smallest.
- How big can an exponent be? **At most 19,** for `2^19 = 524288`. Every exponent fits in an `int`.
- Is the answer unique? **Yes.** Every whole number above 1 has exactly 1 factorization into primes, and the format fixes the order.

Nothing here overflows: every number stays at most 10^6 while we divide it. The difficulty is speed, and the order of the primes.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `12 1 7 45 60` → `2^2 3^1`, `1`, `7^1`, `3^2 5^1`, `2^2 3^1 5^1`.

**Why this example?** It has the special value 1, a prime, a number whose smallest prime is not 2 (45), and numbers with 2 and 3 different primes. All are small enough to check in your head.

**Example 2:** `1000000 999983 524288` → `2^6 5^6`, `999983^1`, `2^19`.

**Why this example?** It reaches the limit. 999983 is a big prime, the worst case for trial division, because no divisor stops the search early. 524288 is `2^19`, the biggest exponent possible.

**Example 3:** `510510 720720 2` → `2^1 3^1 5^1 7^1 11^1 13^1 17^1`, `2^4 3^2 5^1 7^1 11^1 13^1`, `2^1`.

**Why this example?** 510510 has 7 different primes, the most for any number up to 10^6, so it is the longest line. 720720 mixes big and small exponents. 2 is the smallest number that is not 1.

Let's start from index 0 and factorize 60 the way we learned in S1, by trial division:

- `d = 2`: `60 % 2 = 0`. Divide: 30, then 15. `15 % 2 = 1`, stop. Term `2^2`. Left: 15.
- `d = 3`: `3 · 3 = 9 ≤ 15`, and `15 % 3 = 0`. Divide: 5. Term `3^1`. Left: 5.
- `d = 4`: `4 · 4 = 16 > 5`. Stop the loop. The leftover 5 is above 1, so it is a prime: term `5^1`.

The line is `2^2 3^1 5^1`. Trial division finds the primes in increasing order on its own, because `d` goes up. That is nice. The problem is the cost.

Observations:

- **Trial division is slow exactly when `x` is prime or has a big prime factor.** For 999983 it tries every `d` from 2 to 999, about 1000 steps, and finds nothing.
- **All numbers are at most 10^6,** so a table indexed by the number is possible: 10^6 entries.
- **If we knew 1 prime factor of every number, factorizing would be a chain of lookups.** Knowing that 60 has the factor 2 gives `60 = 2 · 30`; knowing 30 has the factor 2 gives `30 = 2 · 15`; and so on.
- **If that stored factor is the smallest one, the chain gives the primes in increasing order,** exactly the format we need.

### Brute force

Trial division for each number on its own:

```
for each x:
    if x == 1: print 1, continue
    d = 2
    while d * d <= x:
        if x % d == 0: count how many times d divides x, write d^e
        d = d + 1
    if x > 1: write x^1      (the leftover is a prime)
    print the terms
```

It is correct, and it is our `brute.py`. How slow is it? For a number near 10^6 it does up to `√(10^6) = 1000` steps. With 10^5 numbers, that is up to **10^5 · 1000 = 10^8 steps.** In C++ that is about half a second, so it would even pass there. But in Python each step costs far more: our tests have 9 · 10^4 big primes, and the trial-division program `wrong-trial-each.py` takes about 12 seconds on them, against a 3-second limit. And if the limit were 10^7 instead of 10^6, even C++ would struggle.

A "better" version divides only by primes up to 1000 (there are 168 of them), using a small sieve. That cuts 1000 steps to 168 per number, about 1.7 · 10^7 in all. It is a good idea, and the problem `sieve-primes-factorize-big` needs it for numbers up to 10^12. But for numbers up to 10^6 we can do much better.

> **Note:** The cost of trial division depends on the size of the **largest** prime factor, not on how many factors there are. A prime near 10^6 is the worst input. When you test a factorizer for speed, feed it big primes, not random numbers.

### Optimal

Build a table `spf[v]`, the **smallest prime factor** of `v`, for every `v` up to `m`, the largest number in the input. Then factorizing `x` is:

```
while x > 1:
    p = spf[x]
    e = 0
    while x % p == 0: x = x / p, e = e + 1
    write p^e
```

Each round reads the smallest prime still in `x`, strips all its copies, and moves on. The next `spf[x]` is the smallest prime of what is left, which is larger than `p` (all copies of `p` are gone). So **the primes come out in increasing order,** with no sorting.

How many steps per number? Every division at least halves `x` (the smallest prime is at least 2), so there are at most `log2(10^6) ≈ 20` divisions. Compare that with 1000 for trial division.

How do we fill `spf`? With a sieve, almost the same as the prime sieve:

1. Set `spf[v] = v` for every `v`. For a prime, that is already correct: its smallest prime factor is itself.
2. For each `p` from 2 while `p · p ≤ m`: if `spf[p] == p`, then `p` is prime. Walk its multiples `j = p · p, p · p + p, ...` up to `m`, and **if `spf[j]` is still `j`**, write `spf[j] = p`.

The check "if `spf[j]` is still `j`" is the whole trick. The primes are visited in increasing order, so the **first** prime to reach `j` is the smallest prime that divides `j`. The check lets only that first one write. Any later, larger prime sees that `spf[j]` is already set and leaves it alone.

Why may we start at `p · p` again? Take a composite `j` with smallest prime `p`. Then `j = p · k` with `k ≥ p` (every prime of `k` is at least `p`), so `j ≥ p · p`, and the walk of `p` reaches it. The multiples of `p` below `p · p` have a smaller prime factor, which already wrote its value.

Let's fill the table for Example 1, where `m = 60`:

- `p = 2`: prime. Write 2 into `spf` of 4, 6, 8, ..., 60.
- `p = 3`: prime. Walk 9, 12, 15, ..., 60. Only the odd ones are still unset: `spf[9] = spf[15] = spf[21] = ... = spf[57] = 3`. 12, 18, 24 and the other even ones keep 2.
- `p = 4`: `spf[4] = 2`, not 4, so 4 is not prime. Skip.
- `p = 5`: prime. Walk 25, 30, ..., 60. Unset are 25, 35 and 55: they get 5. 30 keeps 2, 45 keeps 3.
- `p = 6`: `spf[6] = 2`, not prime. Skip.
- `p = 7`: `7 · 7 = 49 ≤ 60`, and 7 is prime. Walk 49 and 56: 49 gets 7, 56 keeps 2.
- `p = 8`: `8 · 8 = 64 > 60`. Stop.

Now factorize with lookups:

- `12`: `spf[12] = 2`. Divide twice: 3. Term `2^2`. `spf[3] = 3`. Divide once: 1. Term `3^1`. Line `2^2 3^1`.
- `1`: special case. Line `1`.
- `7`: `spf[7] = 7`. Divide once: 1. Line `7^1`.
- `45`: `spf[45] = 3`. Divide twice: 5. Term `3^2`. `spf[5] = 5`. Term `5^1`. Line `3^2 5^1`.
- `60`: `spf[60] = 2`, twice, 15. `spf[15] = 3`, once, 5. `spf[5] = 5`, once, 1. Line `2^2 3^1 5^1`.

No trial division anywhere.

Now the tempting wrong turns.

The first is **dropping the check**. It is natural to write "for each prime `i`, set `spf[j] = i` for all its multiples" and not think about who writes first. **This gives the wrong answer!** For `j = 12`, the prime 2 writes 2, and then the prime 3 writes 3 over it. After the sieve, `spf[12] = 3`: the **largest** prime factor, not the smallest. Factorizing still terminates, and even gives the right primes and exponents, but in **decreasing** order: `3^1 2^2`. Example 1 shows it on the very first number. Our `wrong-spf-overwritten.java` makes this slip. The lesson: when several writers can reach the same box, decide which one should win, and make the code enforce it.

The second is **leaving the primes unset**. Some learners start the table at 0 and write only composite numbers, thinking "a prime has no smaller factor, so nothing to store". Then `spf[7] = 0`. The factor loop reads `p = 0` and computes `x % 0`: a division by zero, which crashes in every language (Python raises `ZeroDivisionError`, C++ and Java crash or raise an exception). Every composite number ends with a prime, so this crashes on almost any input. Our `wrong-primes-unset.py` does this. Starting with `spf[v] = v` removes the problem: primes are correct before the sieve begins.

The third is the **special case 1**. With no check, `while (x > 1)` never runs for `x = 1`, the line has no terms, and the program prints an empty line. The format says `1`. Our `wrong-one-empty.cpp` misses it.

> **Note:** A sieve that stores "some factor" for each number can store the smallest, the largest, or any. The smallest needs the "only if still unset" check with primes in increasing order. The largest is what you get without the check. Know which one your code builds, because the order of the output depends on it.

**Why is it correct?** By the argument above, after the sieve `spf[v]` is the smallest prime factor of every `v` from 2 to `m`. In the factor loop, `p = spf[x]` divides `x`, so dividing by it while possible gives the exact exponent of `p`. What remains has no factor `p` and no smaller prime (they were removed earlier), so the next `spf` is the next larger prime of `x`. The loop ends when `x = 1`, after writing every prime of the original number once, in increasing order.

**C++: the table, then a chain of lookups per number.**

```cpp
vector<int> spf(m + 1);
for (int v = 0; v <= m; v++) spf[v] = v;
for (long long p = 2; p * p <= m; p++) {
    if (spf[p] == p) {
        for (long long j = p * p; j <= m; j += p) {
            if (spf[j] == j) spf[j] = (int)p;
        }
    }
}
// for one number x:
if (x == 1) { out += "1\n"; }
else {
    string parts;
    while (x > 1) {
        int p = spf[x], e = 0;
        while (x % p == 0) { x /= p; e++; }
        if (!parts.empty()) parts += ' ';
        parts += to_string(p) + "^" + to_string(e);
    }
    out += parts + "\n";
}
```

The separator is added **before** every term except the first, so there is no trailing space. All the lines go into 1 string, printed once.

**Java: the same with an `int[]` and a `StringBuilder`.**

```java
int[] spf = new int[m + 1];
for (int v = 0; v <= m; v++) spf[v] = v;
for (long p = 2; p * p <= m; p++) {
    if (spf[(int) p] == p) {
        for (long j = p * p; j <= m; j += p) {
            if (spf[(int) j] == j) spf[(int) j] = (int) p;
        }
    }
}
// for one number x:
if (x == 1) out.append("1\n");
else {
    boolean first = true;
    while (x > 1) {
        int p = spf[x], e = 0;
        while (x % p == 0) { x /= p; e++; }
        if (!first) out.append(' ');
        first = false;
        out.append(p).append('^').append(e);
    }
    out.append('\n');
}
```

Both use a 64-bit `p` and `j` for the square, for the same reason as in the prime sieve: if the loop ever ran with `p` near 10^6, `p · p` would pass `2^31 - 1`. Here the loop stops at `p = 1000`, but the habit costs nothing.

## Writing The Solution

If the table and the chain are clear, this part is short. Sanity checks first:

- Does `spf[v]` start as `v`, so that primes are right without being written?
- Does a multiple get written only while `spf[j] == j`, so the smallest prime wins?
- Is the sieve built up to the **largest** number in the input?
- Does the factor loop divide out **all** copies of `p` before the next lookup?
- Is there exactly 1 space between terms, none at the end, and `^1` for exponent 1?
- Does `x = 1` print `1`?

[[code-tabs]]

All 5 programs read every number first to find `m`, fill `spf` with the "only if still unset" sieve, and factorize each number with lookups. They print each term as `p^e` with 1 space before every term but the first. C keeps the table `static` and writes the output into 1 buffer; a line has at most 7 terms, so 64 characters per line is plenty. JavaScript stores the table in an `Int32Array`; its `x /= p` is exact because `p` divides `x`.

## Testing / Reflection

Let's run the code on Example 1 and watch each prime come out of the table.

[[visual:spf-dry-run]]

12 needs 2 lookups, 45 needs 2, 60 needs 3, 7 needs 1, and 1 needs none. Every lookup removes a whole prime with all its copies, so the steps are tiny.

**Time complexity:** O(M log log M + q · log x), where `M` is the largest number. The sieve walks the multiples of each prime up to `√M`, about `M · log log M` steps. Each number then takes at most about 20 divisions. For `M = 10^6` and `q = 10^5` that is a few million steps, against up to 10^8 for trial division.

**Space complexity:** O(M) for the table: 10^6 `int` values, about 4 MB.

Interesting observations:

- **Store the smallest prime factor, and factorizing becomes lookups.** The table answers "what is 1 prime of `v`?" for every `v` at once.
- **The smallest one gives the order for free.** Peeling the smallest prime each time lists the primes in increasing order.
- **"Who writes first" is a design choice.** With the check, the smallest prime wins; without it, the largest does.
- **`spf[v] = v` at the start handles every prime.** No special case needed in the sieve or in the loop.
- **The chain is at most `log2 x` long,** because each division at least halves the number.

How we tested it:

- The brute force, trial division per number, checked every small test.
- Every test with a number that has 2 or more different primes catches the overwritten table (decreasing order).
- Every test with a prime, or a composite ending in a prime, catches the table with primes left at 0.
- Tests with 1 between other numbers catch the empty line.
- Tests with 9 · 10^4 primes near 10^6 make trial division in Python run about 12 seconds.
- Powers like `2^19` and `3^12`, and the 7-prime number 510510, check long exponents and long lines.

Common mistakes:

- Writing `spf[j] = p` without the check, and getting the largest prime first.
- Leaving primes at 0 and dividing by 0.
- Printing an empty line for 1.
- Printing `7` instead of `7^1`, or a space at the end of the line.
- Dividing by `p` only once per lookup, which writes `2^1 2^1` instead of `2^2`.
- Building the table up to a fixed size smaller than the largest number.

Related problems in this chapter: `prime-count-queries` (the plain sieve with a prefix count), `divisor-count-and-sum` (the number and sum of divisors, which also follow from the exponents), `square-product-pairs` (the SPF table used to find the square-free part of each number), and `sieve-primes-factorize-big` (numbers up to 10^12, where a table is impossible and only division by sieved primes works).

Interview follow-ups:

- **How many divisors does `x` have?** If `x = p1^e1 · p2^e2 · ...`, the count is `(e1 + 1) · (e2 + 1) · ...`, straight from the factorization.
- **What if the numbers go up to 10^7?** The table is 10^7 `int` values, 40 MB; that still fits in 256 MB. A linear sieve fills it in exactly 1 write per number.
- **What if the numbers go up to 10^12?** A table is impossible. Divide by the primes up to 10^6 only; whatever is left above 1 is a prime.
- **Can you get the largest prime factor instead?** Yes: drop the check, and the last prime to write wins.
- **What if you only need the distinct primes, not the exponents?** The same chain, writing `p` once per round.

**Revision card:** `spf[v] = v`; for prime `p` with `p · p ≤ m`, for `j = p · p` step `p`: if `spf[j] == j` then `spf[j] = p`; factor with `p = spf[x]`, divide all copies, write `p^e`; `1` for `x = 1`; O(M log log M + q log x).

**A sieve can store more than "prime or not": store the smallest prime factor, and every factorization becomes a short chain of lookups that already comes out in order.**
