## Problem

**`q` players each name a number `n` up to 10^6. For each one, print how many prime numbers there are from 1 to `n`, with `n` included.**

```
Input:
5
10 1 2 30 20

Output:
4
0
1
10
8
```

The primes up to 30 are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29. Up to 10 there are 4 of them (2, 3, 5, 7). Up to 1 there are none. Up to 2 there is 1, the number 2 itself. Up to 30 there are all 10, and up to 20 the first 8.

## Understand The Problem

Let's not jump to code. A prime count looks like a problem we already solved in earlier stages, with 1 number and a loop. What is new here is the word **many**: many players, each with a big `n`. So let's first be exact about what is asked, and then about how much work the limits allow.

The task, piece by piece:

- **A prime** has exactly 2 divisors, 1 and itself. So 2 is prime (the only even one), 1 is **not** prime (it has 1 divisor), and 0 is not prime.
- **From 1 to `n`, `n` included.** If `n` is itself prime, it counts. For `n = 7` the answer is 4 (2, 3, 5, 7), not 3. This "included" is the first place where an off-by-one hides.
- **One answer per player, in input order.** The numbers are not sorted, and the same number can come twice.
- **We print counts,** not the primes themselves.

The shape of the solution, before we know it:

```
read q and the q numbers -> prepare something once -> for each n: answer quickly -> print q lines
```

That middle box, "prepare something once", is the whole lesson of this problem. When the same kind of question comes `10^5` times, we stop answering each question from scratch and build a table that answers all of them.

> **Note:** When a problem says "`q` queries", look at the limits on `q` and on each query together. Their product is the work of the plain method. If it is far over 10^8, the plan must be: precompute once, then answer each query in O(1) or O(log).

### Questions about the input

- How many players? **From 1 to 10^5.**
- How big is `n`? **From 1 to 10^6.** `n = 1` is allowed, and its answer is 0.
- Are the numbers sorted? **No.** And they can repeat.
- Can `n` be prime itself? **Yes,** and then it must be counted.

### Questions about the output

- Is there always an answer? **Yes,** a count, at least 0.
- How large can a count be? **At most 78498,** the number of primes up to 10^6. That fits easily in an `int`.
- How many lines? **Exactly `q`,** 1 per player.

The counts are small, so the output needs no 64-bit numbers. But keep "64-bit" in mind anyway: it will come back inside the sieve, in a place where it is easy to miss.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the numbers `10 1 2 30 20` → `4 0 1 10 8`.

**Why this example?** It has `n = 1` (answer 0), `n = 2` (the smallest prime, which counts itself), and a few normal values. All of them are at most 30, small enough to list every prime by hand, so we can check each answer.

**Example 2:** the numbers `1000000 999983 4` → `78498 78498 2`.

**Why this example?** It reaches the largest allowed `n`. 999983 is the largest prime below 10^6, so the 2 big answers are equal: there is no prime between 999984 and 10^6. Any method that is slow for 1 big `n` shows it here.

**Example 3:** the numbers `7 6 1 3` → `4 3 0 2`.

**Why this example?** 7 and 3 are prime and must count themselves. 6 is not prime, so its answer is 1 less than for 7. A solution that counts the primes **below** `n` instead of up to `n` prints `3 3 0 1` here.

Let's start from index 0 and do Example 3 the slow way, the way we learned in earlier stages. For `n = 7`, test each `x` from 2 to 7:

- `x = 2`: the first divisor to try is `d = 2`, but `2 · 2 = 4 > 2`, so there is nothing to try. Prime. Count 1.
- `x = 3`: `2 · 2 = 4 > 3`, no divisor to try. Prime. Count 2.
- `x = 4`: `4 % 2 = 0`. Not prime.
- `x = 5`: `5 % 2 = 1`, and `3 · 3 = 9 > 5`. Prime. Count 3.
- `x = 6`: `6 % 2 = 0`. Not prime.
- `x = 7`: `7 % 2 = 1`, and `3 · 3 = 9 > 7`. Prime. Count 4.

So the answer for 7 is 4. Then for `n = 6` we would do the same again for 2 to 6, and get 3. Notice that we just tested 2, 3, 4, 5, 6 a second time. The next player would make us test them a third time.

Observations:

- **The primality of a number never changes.** Whether 97 is prime does not depend on which player asks. So every repeated test is pure waste.
- **All queries ask about the same range,** 1 to some `n` with `n ≤ 10^6`. One table of "is `x` prime?" for every `x` up to the largest `n` serves every player.
- **"How many primes in 1..`n`" is a prefix count.** Once we have the table, `cnt[n] = cnt[n - 1] + (1 if n is prime)`. That is the same prefix idea as prefix sums: build once, answer each query in O(1).
- **The table itself should not be built by trial division.** There is a faster way: cross out multiples.

### Brute force

The plain way answers each player on its own.

```
for each n:
    count = 0
    for x = 2 to n:
        if x has no divisor d with 2 <= d and d * d <= x: count = count + 1
    print count
```

It is clearly correct: it tests every number in the range with the method from S1. But how slow is it? For 1 player with `n = 10^6`, it tests about 10^6 numbers. Each prime alone costs up to `√x ≈ 1000` divisions, and there are 78498 primes below 10^6, so that is already about 7.8 · 10^7 divisions for **1** player. With 10^5 players we get about **10^5 · 10^6 = 10^11 numbers to test**, and many times that in divisions. No language does that in 1 second; this would take hours. Our `wrong-trial-each.java` is exactly this program, and the big tests stop it.

Even the "better" idea of testing each number only once, and caching the answer, still costs about `10^6 · 1000 / 2` divisions in the worst case for the table. It works, but there is a method that is both simpler and faster.

> **Note:** Moving a loop out of the query loop is the most common speed-up in competitive programming. Ask: "Does this work depend on the query?" If it does not, do it once before the queries.

### Optimal

The **sieve of Eratosthenes** builds the whole table "is `x` prime?" for `x` from 0 to `m` without testing any number by division. The idea is to **cross out** instead of **test**:

1. Mark every number from 2 to `m` as "prime". Mark 0 and 1 as "not prime".
2. Take the smallest number `p` that is still marked. It is prime: if it had a smaller divisor, that divisor's prime factor would have crossed it out already.
3. Cross out the multiples of `p`: they have `p` as a divisor, so they are not prime.
4. Go to the next marked number and repeat.

Two details make it fast and correct.

**Detail 1: start crossing at `p · p`.** The multiples `2p, 3p, ..., (p - 1) · p` all have a factor smaller than `p`, so a smaller prime has already crossed them out. For `p = 5`: 10 was crossed by 2, 15 by 3, 20 by 2. The first multiple of 5 that is still marked can be 25. So the inner loop runs `j = p · p, p · p + p, p · p + 2p, ...` up to `m`.

**Detail 2: stop the outer loop when `p · p > m`.** If `p · p > m`, then crossing would start beyond `m`, so there is nothing left to do. Every composite number `x ≤ m` has a prime factor at most `√x ≤ √m`, so it has been crossed by then. For `m = 10^6`, the outer loop stops at `p = 1000`.

Now the part where 64 bits come back. Many learners keep detail 1 but forget detail 2, and run the outer loop all the way to `m`:

```cpp
for (int p = 2; p <= m; p++)
    if (isPrime[p])
        for (int j = p * p; j <= m; j += p) isPrime[j] = 0;
```

It looks fine, and for small `m` it is. But `p` now goes up to 10^6, and `p * p` is computed in a 32-bit `int`. The largest `int` is `2^31 - 1 = 2147483647`. `46340 · 46340 = 2147395600` still fits, but `46341 · 46341 = 2147488281` does not. The first prime at or above 46341 is 46349. When `p = 46349`, `p * p` wraps around to a **negative** number, the check `j <= m` is true, and the program writes to `isPrime[negative]`. **This gives a crash, or worse, a silent wrong answer!** Our `wrong-int-square.cpp` does exactly this, and the test with `46349` in it catches it. The lesson: either loop only while `p * p <= m`, or compute the square in 64 bits (`long long` in C++, `long` in Java). We do both.

Then the **prefix count**. Let `cnt[x]` be the number of primes in `1..x`. Then:

```
cnt[0] = 0
cnt[x] = cnt[x - 1] + (1 if isPrime[x] else 0)
```

and the answer for a player is `cnt[n]`. 1 lookup.

Let's walk Example 1. The largest number is `m = 30`, so we sieve up to 30.

- `p = 2`: still marked, and `2 · 2 = 4 ≤ 30`. Cross out 4, 6, 8, ..., 30.
- `p = 3`: still marked, and `3 · 3 = 9 ≤ 30`. Cross out 9, 12, 15, 18, 21, 24, 27, 30. Some of them (12, 18, 24, 30) were already crossed; that is fine.
- `p = 4`: crossed out by 2, so skip it.
- `p = 5`: still marked, and `5 · 5 = 25 ≤ 30`. Cross out 25 and 30.
- `p = 6`: `6 · 6 = 36 > 30`. Stop.

What is left marked: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. That is 10 primes, and we never divided anything. Note that 7, 11 and 13 never crossed anything: their squares 49, 121 and 169 are beyond 30.

The prefix counts at the values we need:

```
x:      1  2  10  20  30
cnt[x]: 0  1   4   8  10
```

The players ask 10, 1, 2, 30, 20, so we print 4, 0, 1, 10, 8.

Now the other wrong turns.

The first is forgetting that **1 is not prime**. The sieve starts with "everything is prime" and only crosses out multiples of primes. 1 is not a multiple of any prime, so if we do not mark it ourselves, it stays marked. Then `cnt[1] = 1`, and every answer is 1 too large. Example 1 shows it at once: the player with `n = 1` would get 1 instead of 0. Our `wrong-one-is-prime.py` makes this slip.

The second is a **shifted prefix array**. Some learners build the counts as `cnt[i + 1] = cnt[i] + isPrime[i]`, which is a correct way to store "primes below `i + 1`". But then `cnt[n]` means "primes in `0..n - 1`", the primes **below** `n`. When `n` is prime it is missed. Example 3 catches it: `n = 7` gives 3. Our `wrong-primes-below-n.java` does this. **Decide once what `cnt[x]` means, write it in a comment, and check it on `x = 2`:** with our meaning, `cnt[2]` must be 1.

> **Note:** A prefix array has 2 common meanings: "up to and including `x`" or "before `x`". Both are fine. The bugs come from building one and reading it as the other. Test on the smallest case where the difference shows, here `n = 2`.

**Why is it correct?** After the sieve, `isPrime[x]` is true exactly for the primes up to `m`: every composite `x` has a prime factor `p ≤ √x`, and that `p` crossed out `x` (since `x ≥ p · p`), while a prime is never a multiple of a smaller prime, so it is never crossed. Then `cnt[n]` adds `isPrime[1..n]`, which is exactly the number of primes from 1 to `n`.

How much work is the sieve? The prime `p` crosses out about `m / p` numbers, so the total is about `m · (1/2 + 1/3 + 1/5 + 1/7 + ...)` over primes up to `√m`. That sum of `1/p` grows like `log log m`, which is about 2 for `m = 10^6`. So the sieve does a few million steps, not 10^11. The prefix count is 1 more pass of `m` steps, and each player costs 1 step.

**C++: the sieve with a 64-bit square, then the prefix count.**

```cpp
vector<char> isPrime(m + 1, 1);
isPrime[0] = 0;
isPrime[1] = 0;
for (long long p = 2; p * p <= m; p++) {
    if (isPrime[p]) {
        for (long long j = p * p; j <= m; j += p) isPrime[j] = 0;
    }
}
vector<int> cnt(m + 1, 0);
for (int x = 1; x <= m; x++) cnt[x] = cnt[x - 1] + isPrime[x];
// each player: print cnt[n]
```

We use `vector<char>`, 1 byte per number, so 10^6 numbers take about 1 MB. `vector<bool>` would pack 8 numbers per byte and also work; it is a little slower to access, but uses less memory, which matters when the sieve goes to 10^7 or more.

**Java: the same with `boolean[]`.**

```java
boolean[] isPrime = new boolean[m + 1];
Arrays.fill(isPrime, true);
isPrime[0] = false;
isPrime[1] = false;
for (long p = 2; p * p <= m; p++) {
    if (isPrime[(int) p]) {
        for (long j = p * p; j <= m; j += p) isPrime[(int) j] = false;
    }
}
int[] cnt = new int[m + 1];
for (int x = 1; x <= m; x++) cnt[x] = cnt[x - 1] + (isPrime[x] ? 1 : 0);
// each player: append cnt[n] to a StringBuilder
```

A new `boolean[]` in Java is all `false`, so we fill it with `true` first. With 10^5 answers, printing each with `System.out.println` is slow; we collect them in a `StringBuilder` and print once.

## Writing The Solution

If the sieve and the prefix count are clear, this part is short. Sanity checks first:

- Are 0 and 1 marked as not prime before the sieve?
- Does the outer loop stop when `p * p > m`, and is the square computed in 64 bits?
- Does crossing start at `p * p`, not at `p` (which would cross out `p` itself)?
- Does `cnt[x]` include `x` itself, and is the answer `cnt[n]`?
- Do we sieve up to the **largest** `n`, not the first or the last one?
- Do we print all answers at once (fast output for 10^5 lines)?

Note that crossing from `p` instead of `p · p` is not just slower: `j = p` would cross out the prime `p` itself. Crossing from `2 · p` is correct but does extra work.

The code below is a "blank file" problem: the starter has only an empty `main`. You write the reading, the sieve, the counts and the printing yourself.

[[code-tabs]]

All 5 programs read every number first, so they know `m`, the largest `n`. They sieve up to `m` with the square check, build `cnt`, and print `cnt[n]` for each player in order. Python crosses out with a slice assignment, `is_prime[p * p::p] = [0] * k`, which runs in C inside the interpreter and is much faster than a Python loop; the whole sieve to 10^6 takes about 0.2 seconds. JavaScript uses a `Uint8Array`. C keeps the arrays `static`, since 10^6 numbers on the stack could overflow it.

## Testing / Reflection

Let's run the code on Example 1 and watch the sieve cross out, then the queries look up.

[[visual:prime-count-dry-run]]

Only 3 primes, 2, 3 and 5, cross anything when `m = 30`, because the next prime, 7, has `7 · 7 = 49 > 30`. After that, each player is 1 lookup in `cnt`.

**Time complexity:** O(M log log M + q), where `M` is the largest `n`. The sieve is about `M · log log M` steps, the prefix count `M` steps, and the queries `q` steps. For `M = 10^6` and `q = 10^5` that is a few million steps in all, against about 10^11 numbers to test for the brute force.

**Space complexity:** O(M) for `isPrime` and `cnt`: about 1 MB for the flags and 4 MB for the counts at `M = 10^6`.

Why 10^6 and not 10^7 here? In C++ a sieve to 10^7 is easy (10 MB of flags, about 0.1 seconds). In Python, the sieve is still fast with slices, but the prefix count is a plain loop of 10^7 steps and a list of 10^7 numbers, which would take several seconds and hundreds of MB. We keep `n ≤ 10^6` so every language fits comfortably. If you ever need 10^7 in Python, store the counts in an `array` or avoid the full prefix list.

Interesting observations:

- **Precompute when the queries share work.** All players ask about the same numbers 1 to 10^6, so 1 table answers all of them.
- **Crossing beats testing.** The sieve never divides; each prime only steps through its multiples.
- **Start at `p · p`, stop at `√m`.** Both come from the same fact: a composite `x` has a prime factor at most `√x`.
- **`p · p` is where 32 bits break.** Any loop that squares a number up to 10^6 needs 64 bits, or a guard that stops it early.
- **A prefix count turns "how many in 1..n" into 1 lookup,** the same as prefix sums turn "sum of 1..n" into 1 lookup.

How we tested it:

- The brute force, a plain sieve with a fresh count for every player, checked every small test.
- Tests with `n = 1` catch 1 left as prime.
- Tests where many `n` are prime, and pairs `p` and `p - 1`, catch the shifted prefix that counts the primes below `n`.
- Tests with `n` of at least 46349 make the 32-bit `p * p` overflow and crash.
- Tests with 10^5 players near 10^6 make the trial division per player run for hours.
- Squares of primes such as 25 and 49 check that the crossing starts exactly at `p · p`.

Common mistakes:

- Leaving 1 marked as prime.
- Reading `cnt[n - 1]`, or building the prefix shifted by 1, and missing `n` when it is prime.
- Computing `p * p` in an `int` with `p` up to 10^6.
- Starting the crossing at `p`, which crosses out the prime itself.
- Sieving up to the first or last query instead of the largest one.
- Printing 10^5 lines one by one with slow output.

Related problems in this chapter: `spf-factor-lines` (the same sieve, but storing the smallest prime factor of every number, to factorize quickly), `divisor-count-and-sum` (walk the multiples of every `d`, not only of primes), `prime-gap-largest` (the sieve, then a scan over consecutive primes), and `segmented-prime-count` (count primes in a window far beyond 10^6).

Interview follow-ups:

- **What if `n` can be 10^7 and memory is tight?** Use `vector<bool>` or a bitset (8 numbers per byte), and sieve only odd numbers, which halves it again.
- **What if each query is a range `[l, r]` instead of `1..n`?** The answer is `cnt[r] - cnt[l - 1]`, the same prefix idea as range sums.
- **What if `n` can be 10^12?** A table up to 10^12 is impossible. For a short window `[L, R]`, sieve only that window with the primes up to `√R`; that is `segmented-prime-count`.
- **Can the sieve run in exactly O(M)?** Yes, the linear sieve crosses out each composite exactly once, through its smallest prime factor. In practice the plain sieve is just as fast at 10^6.
- **What if the queries come online, one at a time, and you cannot read them all first?** Sieve up to the stated limit, 10^6, before the first query.

**Revision card:** mark 0 and 1 not prime; for each `p` with `p · p ≤ m` still marked, cross `p · p, p · p + p, ...`; `cnt[x] = cnt[x - 1] + isPrime[x]`; answer `cnt[n]`; 64-bit square; O(M log log M + q).

**When many queries ask about the same small world, stop answering them one by one: build the table once, with the sieve, and let a prefix count answer each query in 1 step.**
