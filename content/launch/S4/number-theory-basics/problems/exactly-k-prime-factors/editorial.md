## Problem

**Answer `q` questions. For each `(n, k)`, with `n` up to `10^6` and `k` from 1 to 7, print how many numbers `x` from 1 to `n` have exactly `k` distinct prime factors.**

```
Input:
4
10 2
12 1
12 2
12 3

Output:
2
8
3
0
```

Up to 10, only 6 and 10 have 2 different primes. Up to 12, the numbers 2, 3, 4, 5, 7, 8, 9 and 11 have 1 (8 numbers), and 6, 10 and 12 have 2 (3 numbers). No number up to 12 has 3 different primes; the first is `30 = 2 · 3 · 5`.

## Understand The Problem

Let's not jump to code. First, let's be exact about "distinct prime factors". We write `omega(x)` for **the number of different primes that divide `x`**. Repeats do not count:

- `12 = 2 · 2 · 3`: the different primes are 2 and 3, so `omega(12) = 2`, not 3.
- `8 = 2 · 2 · 2`: only the prime 2, so `omega(8) = 1`.
- `30 = 2 · 3 · 5`: `omega(30) = 3`.
- `1` has no prime factor at all: `omega(1) = 0`, so 1 is never counted, whatever `k` is.

Here are the first 12 numbers:

| x | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| primes | - | 2 | 3 | 2 | 5 | 2 3 | 7 | 2 | 3 | 2 5 | 11 | 2 3 |
| omega(x) | 0 | 1 | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 2 | 1 | 2 |

A question `(n, k)` asks: in the first `n` columns of this table, how many times does `k` appear in the last row?

**Why is `k` at most 7?** The smallest number with 8 different primes is `2 · 3 · 5 · 7 · 11 · 13 · 17 · 19 = 9699690`, far above `10^6`. The smallest with 7 is `2 · 3 · 5 · 7 · 11 · 13 · 17 = 510510`, and below `10^6` there are exactly 8 numbers with 7 different primes. So for `k = 7` most answers are small, and for `n < 510510` they are 0.

**Is this the same as counting divisors?** No. The number of divisors of `12` is 6 (1, 2, 3, 4, 6, 12), its number of prime factors with repeats is 3 (2, 2, 3), and its number of distinct primes is 2. They are related (a number with `k` distinct primes has at least `2^k` divisors), but this problem asks only for the last one.

> **Note:** When a problem has many questions about the same small range of numbers, the plan is almost always the same: compute a table for the whole range once, then turn each question into a table lookup. Here the range is `1..10^6` and there can be `5 · 10^4` questions, so anything that works per question on the whole range is too slow.

The shape of the solution, before we know it:

```
sieve omega(x) for all x up to 10^6 -> prefix counts per k -> each question is 1 lookup -> print q lines
```

### Questions about the input

- How many questions? **From 1 to `5 · 10^4`.**
- How big is `n`? **From 1 to `10^6`.** The range always starts at 1.
- What is `k`? **From 1 to 7.** Never 0, so we never have to count the number 1.
- Can questions repeat or come in any order? **Yes.** Each one is answered on its own line, in the input order.

### Questions about the output

- How many lines? **1 per question.**
- Is `n` itself included? **Yes,** "from 1 to `n`, both included". This matters: `(30, 3)` is 1 because 30 itself counts.
- Can an answer be 0? **Yes,** for example `(12, 3)` or `(1, 1)`.
- How big can an answer get? At most `n`, so at most `10^6`. The largest is `(10^6, 3)` with 379720. An `int` is fine.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** `(10, 2)`, `(12, 1)`, `(12, 2)`, `(12, 3)` → `2`, `8`, `3`, `0`.

**Why this example?** It uses the table above. It has prime powers like 4, 8 and 9 that look as if they had "many" factors but have only 1 distinct prime, and 12 itself, which has 2 distinct primes but 3 prime factors with repeats. It also has an answer 0.

**Example 2:** `(30, 3)` → `1`.

**Why this example?** 30 is the first number with 3 different primes, and it is `n` itself. A solution that counts only the numbers below `n` prints 0.

**Example 3:** `(2018, 2)` → the count includes `2018 = 2 · 1009`.

**Why this example?** 1009 is a prime above `√10^6 = 1000`. A sieve that copies the usual "stop at `p · p ≤ N`" never walks the multiples of 1009, so it thinks 2018 has only 1 prime. Big primes appear at most once in a number up to `10^6`, but they do appear.

**Example 4:** `(97, 1)` → `35` and `(96, 1)` → `34`.

**Why this example?** 97 is a prime, so it is in house 1, and moving `n` from 96 to 97 adds exactly 1. It checks once more that `n` is included.

Let's start from `x = 1` and build the last row of the table for Example 1 by hand, the slow way: factorize each number.

- `x = 1`: no prime. 0.
- `x = 2`: prime. 1.
- `x = 3`: prime. 1.
- `x = 4 = 2 · 2`: only 2. 1.
- `x = 5`: prime. 1.
- `x = 6 = 2 · 3`: 2.
- `x = 7`: prime. 1.
- `x = 8 = 2 · 2 · 2`: only 2. 1.
- `x = 9 = 3 · 3`: only 3. 1.
- `x = 10 = 2 · 5`: 2.
- `x = 11`: prime. 1.
- `x = 12 = 2 · 2 · 3`: 2 and 3. 2.

Then `(10, 2)` counts the 2s among the first 10 values: 6 and 10, so 2. `(12, 1)` counts the 1s among all 12: 8. `(12, 2)`: 3. `(12, 3)`: none, 0.

Now let's build the same row **by primes** instead of by numbers. Start with all zeros. The prime 2 divides 2, 4, 6, 8, 10, 12: add 1 to each. The prime 3 divides 3, 6, 9, 12: add 1. The prime 5: 5 and 10. The prime 7: 7. The prime 11: 11. Every number now holds the count of different primes that divide it, because each such prime added exactly 1:

| x | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| after p = 2 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 |
| after p = 3 | 0 | 1 | 1 | 1 | 0 | 2 | 0 | 1 | 1 | 1 | 0 | 2 |
| after p = 5, 7, 11 | 0 | 1 | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 2 | 1 | 2 |

Observations:

- **`omega(x)` is "how many primes divide `x`", and each prime `p` divides exactly its multiples.** So adding 1 along the multiples of every prime builds `omega` for the whole range, the same "for every `d`, walk its multiples" idea as the divisor sieve.
- **We find the primes on the way.** When the walk reaches `p` and `omega[p]` is still 0, no smaller prime divides `p`, so `p` is a prime. This is the sieve of Eratosthenes, with "add 1" in place of "cross out".
- **Every prime must walk, even the big ones.** The usual prime sieve may start crossing at `p · p` and stop at `p ≤ √N`, because it only cares whether a number is composite. Here we count primes, so a number like `2018 = 2 · 1009` needs the walk of 1009 too.
- **After the table, each question is a count over a prefix.** "How many `x ≤ n` have `omega(x) = k`" is a prefix sum over the indicator "`omega(x) = k`". With 7 possible `k`, that is 7 prefix arrays.

**A wrong turn first.** "Number of prime factors" is often taught with repeats: `12 = 2 · 2 · 3` has 3 prime factors. Someone builds the table so that every prime power adds 1 too: the multiples of 2 get 1, the multiples of 4 get 1 more, the multiples of 8 one more again. Then `omega(4) = 2` and `omega(12) = 3`. On Example 1 this puts 4, 9 and 6, 10 into house 2, and `(10, 2)` prints 4 instead of 2. **But this gives the wrong answer!** The statement asks for **different** primes. **Lesson: read whether a count of factors is with or without repeats. In formulas they have different names: `omega(x)` for distinct primes, `Omega(x)` with repeats.**

**A second wrong turn.** Someone has the prime sieve in their fingers and writes the outer loop as `for p = 2; p · p ≤ N; p++`. For crossing out composites that is correct. For counting it is not: the primes above 1000 never walk their multiples. Small tests with `n ≤ 1000` all pass. Then `(2018, 2)` misses 2018, because 1009 never added its 1. **Lesson: a known algorithm with a changed job may need a changed loop. Ask why the original stops early, and whether that reason still holds.**

### Brute force

The plain way answers each question from scratch:

```
for each question (n, k):
    total = 0
    for x = 1 .. n:
        count the distinct primes of x by trial division up to sqrt(x)
        if that count == k: total++
    print total
```

It is clearly correct: it checks the definition for every `x`.

How slow is it? Trial division of 1 number up to `10^6` can take up to 1000 divisions, and on average several hundred. For 1 question with `n = 10^6`, that is around `10^8` divisions. With `5 · 10^4` such questions it is around `5 · 10^12`. Even a single large question uses most of the 1 second limit in C++. It is a fine checker for `n` up to 2000.

Where is the waste? Every question rebuilds the same `omega` values for the same numbers, and each number is factorized from scratch, even though the factorization of every number up to `10^6` can be found together, in 1 sweep, much faster than one at a time.

### Optimal

The solution has 3 parts: build `omega` for all `x ≤ 10^6`, build 7 prefix counts, answer each question with 1 lookup.

**Step 1: the `omega` sieve.**

```
omega[0..M] = 0
for p = 2 .. M:
    if omega[p] == 0:            p is a prime
        for m = p, 2p, 3p, ... <= M:
            omega[m] += 1
```

Why is `p` a prime when `omega[p] == 0`? If `p` were composite, it would have a prime factor `r < p`, and when the loop was at `r`, it walked `r, 2r, ...` and added 1 to `omega[p]`. So a value still 0 at `p` means no smaller prime divides `p`.

How much work is it? The inner walk for the prime `p` takes `M / p` steps. Adding over all primes up to `M` gives `M · (1/2 + 1/3 + 1/5 + 1/7 + ...)`, and the sum of `1/p` over primes up to `M` grows like `ln ln M`, about 2.9 for `M = 10^6`. So about `3 · 10^6` additions. The outer loop is another `10^6` cheap checks.

**Step 2: prefix counts.** For each `k` from 1 to 7, `pre[k][x]` is the number of `y` from 1 to `x` with `omega(y) = k`:

```
pre[k][0] = 0
pre[k][x] = pre[k][x - 1] + (omega[x] == k ? 1 : 0)
```

That is `7 · 10^6` simple steps. In memory it is 8 rows (row 0 is unused, so that the row number equals `k`) of `10^6 + 1` integers, about 32 MB as `int`, well inside 256 MB.

**Step 3: each question.** `(n, k)` → `pre[k][n]`. Because `pre[k][n]` counts `1..n`, `n` is included. There is no subtraction, because every range starts at 1.

Let's walk Example 1. After the sieve the `omega` row for `1..12` is `0 1 1 1 1 2 1 1 1 2 1 2`. Then:

| x | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| pre[1][x] | 0 | 1 | 2 | 3 | 4 | 4 | 5 | 6 | 7 | 7 | 8 | 8 |
| pre[2][x] | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 2 | 2 | 3 |

`(10, 2)` → `pre[2][10] = 2`. `(12, 1)` → `pre[1][12] = 8`. `(12, 2)` → `pre[2][12] = 3`. `(12, 3)` → `pre[3][12] = 0`. All 4 match the hand count.

And Example 2: up to 30, `omega` is 3 only at 30, so `pre[3][29] = 0` and `pre[3][30] = 1`. The answer to `(30, 3)` is 1. A solution that prints `pre[k][n - 1]` gets 0 here, and also prints 1 instead of 2 for `(10, 2)`, since 10 itself is one of the 2.

Example 4 is a good check of house 1. A number has exactly 1 distinct prime when it is a prime power `p^e`. Up to 100 there are 25 primes, and the higher prime powers are 4, 8, 16, 32, 64 (powers of 2), 9, 27, 81 (powers of 3), 25 (5^2) and 49 (7^2): 10 more. So `pre[1][100] = 35`. 97 is the last prime up to 100 and no prime power lies between 97 and 100, so `pre[1][97] = 35` too, while `pre[1][96] = 34`.

**Another way to get `omega`: the smallest-prime-factor sieve.** You could also build `spf[x]` (as in `spf-factor-lines`) and then compute `omega[x]` from smaller values: with `p = spf[x]` and `y = x / p`, `omega[x] = omega[y]` if `p` still divides `y`, and `omega[y] + 1` otherwise. This visits each `x` once after the sieve and gives the same table. It is a nice exercise in reusing a table, but the "add 1 along the multiples" sieve is shorter and clearly correct, so we use it here.

**C++.**

```cpp
vector<unsigned char> omega(LIMIT + 1, 0);
for (int p = 2; p <= LIMIT; p++) {
    if (omega[p] == 0) {
        for (int m = p; m <= LIMIT; m += p) omega[m]++;
    }
}
vector<vector<int>> pre(8, vector<int>(LIMIT + 1, 0));
for (int k = 1; k <= 7; k++)
    for (int x = 1; x <= LIMIT; x++) pre[k][x] = pre[k][x - 1] + (omega[x] == k);
// each question (n, k):
int res = pre[k][n];
```

`omega` is a `vector<unsigned char>`: values are at most 7, so 1 byte each is enough, and the whole table is 1 MB. `m` stays at most `10^6 + p`, which fits in an `int`.

**Java.**

```java
byte[] omega = new byte[LIMIT + 1];
for (int p = 2; p <= LIMIT; p++) {
    if (omega[p] == 0) {
        for (int m = p; m <= LIMIT; m += p) omega[m]++;
    }
}
int[][] pre = new int[8][LIMIT + 1];
for (int k = 1; k <= 7; k++)
    for (int x = 1; x <= LIMIT; x++) pre[k][x] = pre[k][x - 1] + (omega[x] == k ? 1 : 0);
// each question (n, k):
int res = pre[k][n];
```

A Java `byte` is signed, but our values never pass 7, so `omega[m]++` is safe. `new int[8][LIMIT + 1]` is filled with zeros, so `pre[k][0] = 0` comes for free. Row 0 is unused; it keeps the index equal to `k`.

**Why is it correct?** The sieve adds 1 to `omega[x]` once for each prime `p` that divides `x`, and for no other `p`: the walk of `p` visits exactly the multiples of `p`, and every prime up to `M` walks, because each prime is recognized by `omega[p] == 0` when the loop reaches it. So `omega[x]` is the number of distinct primes of `x`. `pre[k][n]` is by definition the number of `x` in `1..n` with `omega(x) = k`.

**Complexity boxes.** The brute force is about `O(q · n · √n)`. Could each question be `O(n)` with a precomputed `omega`? Yes, but `5 · 10^4 · 10^6` is still `5 · 10^10`. Precomputing the prefix counts brings each question to `O(1)`, and the one-time cost, about `10^7` simple steps, is the same whatever `q` is.

## Writing The Solution

If the sieve and the prefixes are clear, the code is short. Sanity checks first:

- Does every prime walk its multiples, including the primes above 1000?
- Does the walk start at `p` itself (so that `omega[p] = 1`), not at `p · p`?
- Is `omega[p] == 0` tested **before** the walk of `p` changes it?
- Does each prime add exactly 1, not 1 per power?
- Is the answer `pre[k][n]`, with `n` included?
- Are the questions answered in input order, 1 line each, with fast input and output?

**Why the walk starts at `p`, not at `p · p`.** The prime sieve starts crossing at `p · p` because the smaller multiples `2p, 3p, ...` were already crossed by smaller primes. Here every multiple needs its own +1 from `p`, including `p` itself and `2p`: `omega(2 · 3) = 2` needs the +1 from 3 at 6, although `6 < 9`. Starting at `p · p` would leave `omega(6) = 1`.

**Test it against the brute force.** For `n` up to 2000 the trial-division count is fast enough in Python. Comparing it with the sieve on random questions with small `n` catches the repeats bug at once (4 is in the wrong house) and the `n - 1` bug at once. The `p · p ≤ N` bug is caught only when `n` passes 1000: the first prime that never walks is 1009, so with `n ≤ 1000` the buggy sieve is perfect. Random tests that stay below 1000 would let it through. That is why our tests have `2018 = 2 · 1009` and `1999` on purpose, and many questions with `n` near `10^6` chosen to have a prime factor above 1000.

**About Python speed.** A pure Python double loop over primes and multiples is about `3 · 10^6` additions plus `10^6` checks, close to 2 seconds. The Python reference uses 2 tricks. For the walk, `omega[p::p] = omega[p::p].translate(INC)` takes every `p`-th byte, adds 1 to all of them through a byte table `INC` that maps each value `v` to `v + 1`, and writes them back, all in C. For the questions it does not build the 7 prefix arrays (7 million Python integers would be slow and large); it sorts the questions by `n` and walks once from 1 to the largest `n`, using `part.count(c)` on each new stretch of `omega` to update 7 running counts. Both tricks keep the exact same idea and finish in a fraction of a second. Because of the sorting, the Python dry run below visits the questions in increasing `n`; Sample 1 is already in that order.

[[code-tabs]]

The C++ and Java code match: the `omega` sieve over all primes up to `10^6`, 7 prefix arrays, and 1 lookup per question. The C version is the same with `calloc` and `malloc`. JavaScript uses a `Uint8Array` for `omega` and 7 `Int32Array` prefix arrays.

## Testing / Reflection

Let's run the code on Sample 1. The sieve runs up to 12, the largest `n`; we watch each prime add 1 to its multiples, and then each question read its count.

[[visual:prime-houses-dry-run]]

The primes 2, 3, 5, 7 and 11 each walk their multiples, which leaves `omega = 0 1 1 1 1 2 1 1 1 2 1 2` for `1..12`. Then the questions read 2, 8, 3 and 0.

**Time complexity:** `O(M log log M)` for the sieve, about `3 · 10^6` additions for `M = 10^6`, plus `O(7 · M)` for the prefix counts and `O(1)` per question: `O(M log log M + 7M + q)` in all, about `10^7` simple steps.

**Space complexity:** `O(M)` bytes for `omega` and `O(7 · M)` integers for the prefix counts, about 33 MB in C++ and Java.

Interesting observations:

- **The sieve of Eratosthenes is a framework, not just a prime test.** Changing "cross out" to "add 1" gives `omega`; changing it to "multiply by `(1 - 1/p)`" gives Euler's phi; changing it to "remember `p` if empty" gives the smallest prime factor.
- **A number up to `10^6` has at most 7 distinct primes,** because the product of the first 8 primes is 9699690. So `omega` fits in 1 byte.
- **Most numbers have 2, 3 or 4 distinct primes.** Up to `10^6`, house 3 is the biggest with 379720, then house 2 with 288726 and house 4 with 208034; house 1 (primes and prime powers) has 78734.
- **Prefix counts answer "how many up to `n`" in `O(1)`** for any property you can compute for every number.
- **The early stop of a sieve is an optimisation tied to its job.** For counting it must go away.

How we tested it:

- The brute force, trial-dividing every `x`, checked every test with `n` up to 2000.
- Prime powers 4, 8, 16 and numbers like 12 catch counting with repeats.
- `n` equal to a number with exactly `k` distinct primes (30, 97, 1999, and random ones) catches `pre[k][n - 1]`.
- `2018 = 2 · 1009` and many `n` near `10^6` with a prime factor above 1000 catch the sieve that stops at `p · p ≤ N`.
- Questions with `k = 7` around 510510 and 930930 check the rarest house, and `k` larger than any `omega` up to `n` gives 0.
- `5 · 10^4` questions with `n` near `10^6` make the per-question factorization far too slow.

Common mistakes:

- Counting prime factors with repeats.
- Printing the count below `n` instead of up to `n`.
- Stopping the outer sieve loop at `p · p ≤ N`, or starting the walk at `p · p`.
- Reusing a `composite[]` array from a prime sieve that started at `p · p`: it says which numbers are prime, but the counts still have to come from walking every multiple.
- Rebuilding anything per question.

Related problems in this chapter: `prime-count-queries` (the same plan with 1 property, "is prime", and 1 prefix array), `spf-factor-lines` (a sieve that stores the smallest prime factor, to print each factorization) and `square-product-pairs` (using that factorization to reduce numbers to their square-free part).

Interview follow-ups:

- **What if the questions are ranges `[l, r]`?** Answer `pre[k][r] - pre[k][l - 1]`. The prefix arrays already support it.
- **What if `k` counts prime factors with repeats, `Omega(x)`?** Add 1 for every prime power: walk the multiples of `p`, then of `p^2`, `p^3`, ... The values can reach 19 for `x ≤ 10^6` (for `2^19`), so the prefix arrays need 20 rows, or answer offline.
- **What if memory were tight?** Do not store 7 prefix arrays. Read all questions, sort them by `n`, and walk `x` from 1 to the largest `n` once, keeping 7 running counts, as the Python reference does. That needs only the `omega` bytes.
- **What if `n` goes up to `10^7`?** The same sieve works, with about `3 · 10^7` additions and 10 MB for `omega`; the prefix counts would be 280 MB as `int`, so use the offline sweep instead.
- **What if you need the sum of the distinct primes of `x` instead of their count?** Add `p` instead of 1 during the walk; the values then need a 32-bit type.

- **What if the question is "how many `x ≤ n` have at least `k` distinct primes"?** Build the prefix counts for "`omega(x) ≥ k`" instead, or add `pre[k][n] + pre[k + 1][n] + ... + pre[7][n]`, at most 7 lookups per question.

**Revision card:** `omega` sieve: for `p = 2..M`, if `omega[p] == 0` then add 1 to `omega[p], omega[2p], ...`; every prime walks, from `p` itself; `pre[k][x] = pre[k][x - 1] + (omega[x] == k)` for `k = 1..7`; answer `pre[k][n]`; `O(M log log M + 7M + q)`.

**When many questions ask about the same range of numbers, change the sieve's job to compute the property you need for all of them at once, and let prefix counts answer each question in 1 step.**
