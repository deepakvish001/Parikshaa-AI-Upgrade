## Problem

**Dhabas stand at every prime km stone. For each of `q` trip lengths `n ≤ 10^6`, find the largest gap between 2 neighbouring primes that are both `≤ n`, and the first pair that has it. Print `-1` if there are fewer than 2 primes `≤ n`.**

```
Input:
4
10
30
3
12

Output:
2 3 5
6 23 29
1 2 3
4 7 11
```

The primes up to 30 are `2 3 5 7 11 13 17 19 23 29`. The gaps between neighbours are `1 2 2 4 2 4 2 4 6`. For a trip to km 10 only `2 3 5 7` count, their gaps are `1 2 2`, and the first gap of 2 is between 3 and 5. For km 30 the gap 6 between 23 and 29 is the largest. For km 3 only 2 and 3 count. For km 12 the gap 4 between 7 and 11 is the largest.

## Understand The Problem

Let's not jump to code. Let's first pin down which pairs count and what "first" means.

A pair counts for a trip to km `n` when **both** dhabas are at km `n` or before, and they are **neighbours**: no prime between them. So for `n = 12` the pairs are `(2, 3), (3, 5), (5, 7), (7, 11)`. The pair `(11, 13)` does not count, because 13 is after km 12. The pair `(7, 13)` never counts, because 11 is between them.

The details that decide the output:

- **The gap is `r - p`,** the distance in km. Between 7 and 11 the gap is 4, even though only 3 numbers (8, 9, 10) lie strictly between them.
- **Ties go to the pair nearest km 1.** Up to km 20 the gap 4 appears at `(7, 11)` and at `(13, 17)`. We print `4 7 11`.
- **`n` itself counts.** For `n = 11`, the dhaba at km 11 is on the trip, so the pair `(7, 11)` counts and the answer is `4 7 11`. For `n = 10` it is `2 3 5`.
- **1 is not a prime.** For `n = 2` the only prime is 2, so there is no pair: `-1`. For `n = 3` the first pair is `(2, 3)`, never `(1, 2)`.

The shape of the solution, before we know it:

```
read all questions -> know which km stones are prime -> for each n: best gap among pairs <= n -> print
```

> **Note:** "Up to `n`" and "below `n`" differ exactly when `n` is a prime. Here the answer for `n` can change only at a prime `n`, so that is precisely where the off-by-one shows up.

### Questions about the input

- How many questions? **Up to 5 · 10^4.**
- How large is `n`? **From 1 to 10^6.** There are 78498 primes up to 10^6.
- Can the same `n` be asked twice? **Yes,** and it gets the same answer.

### Questions about the output

- Can there be no answer? **Yes,** for `n = 1` and `n = 2`: print `-1`.
- How big are the numbers? **Small:** the largest gap up to 10^6 is 114, between 492113 and 492227. An `int` is enough.
- Is the answer unique? **Yes.** The tie rule fixes the pair.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the questions `10 30 3 12` → `2 3 5`, `6 23 29`, `1 2 3`, `4 7 11`.

**Why this example?** It has a tie (the gaps `2` at `(3, 5)` and `(5, 7)` for `n = 10`), a question right on a prime that closes a record (`n = 3`), and questions out of order, so an answer cannot just "continue" from the previous one.

**Example 2:** `1 2 100` → `-1`, `-1`, `8 89 97`.

**Why this example?** The 2 questions with no answer, and a larger case where the record gap 8 closes at 97.

**Example 3:** `20 1000000` → `4 7 11`, `114 492113 492227`.

**Why this example?** `n = 20` has a tie of 2 pairs with gap 4. `n = 10^6` is the largest trip, so it checks the sieve at full size.

Let's start from index 0 on Example 1 and write the primes with their gaps:

```
prime:  2  3  5  7  11  13  17  19  23  29
gap:       1  2  2   4   2   4   2   4   6
```

Now read the record so far from left to right: after 3 it is 1 at `(2, 3)`, after 5 it is 2 at `(3, 5)`, after 7 it stays 2 (a tie, so the first pair stays), after 11 it is 4 at `(7, 11)`, after 13, 17, 19 and 23 it stays 4, after 29 it is 6 at `(23, 29)`.

So the answer for any `n` is "the record after the last prime `≤ n`". For `n = 12` the last prime is 11, and the record after 11 is `4 7 11`. For `n = 30` the last prime is 29, record `6 23 29`.

Observations:

- **The answer depends only on the primes `≤ n`,** and it grows as `n` grows: it is a running maximum.
- **The answer changes only at a prime `n`,** and only when that prime closes a gap larger than every earlier one. Up to 10^6 that happens just 18 times.
- **Every question asks about the same list of primes,** just cut at a different point. So the primes should be found once, not once per question.
- **A tie must not replace the record.** The record moves only on a strictly larger gap.

### Brute force

The plain way answers each question on its own:

```
for each question n:
    sieve 2..n, list the primes
    best = none
    for each neighbouring pair (p, r) in order:
        if best is none or r - p > best.gap: best = (r - p, p, r)
    print best, or -1
```

This is clearly correct: it lists exactly the primes `≤ n`, looks at every neighbouring pair from left to right, and replaces only on a larger gap. Our `brute.py` does exactly this.

How slow is it? A sieve up to `n` costs about `n · log log n` steps, roughly `3 · 10^6` for `n = 10^6`. With 5 · 10^4 questions that is about **`1.5 · 10^11` steps**. That is minutes, not 1 second. Even trial division per question would be worse. The brute force repeats the same work again and again: the primes up to 10^6 do not change between questions.

> **Note:** When many questions ask about the same fixed range of numbers, do the expensive work once for the whole range, and store an answer for every possible question. That is the "precompute, then look up" pattern of this chapter.

### Optimal

2 steps: **1 sieve, then 1 walk with a prefix maximum.**

**Step 1: the sieve.** Let `N` be the largest `n` among the questions. Mark every number from 2 to `N` as prime, then for every prime `p` with `p · p ≤ N`, cross out `p · p, p · p + p, p · p + 2p, ...`. Crossing starts at `p · p` because a smaller multiple `k · p` with `k < p` was already crossed out by the prime factor of `k`. What stays marked is exactly the primes. The cost is about `N · log log N`, a few million steps for `N = 10^6`.

**Step 2: the walk.** Go through `x = 2, 3, ..., N` and keep 3 values: `last`, the last prime seen; `best`, the largest gap so far; and `best_from`, the smaller prime of the first pair that reached `best`. When `x` is prime and `last > 0`, its gap is `x - last`; if that is **strictly** larger than `best`, set `best = x - last` and `best_from = last`. Then `last = x`. At every `x`, prime or not, store `gap_at[x] = best` and `from_at[x] = best_from`.

Now the answer for a question `n` is 1 lookup: if `gap_at[n] = 0`, fewer than 2 primes are `≤ n`, so print `-1`; otherwise print `gap_at[n]`, `from_at[n]` and `from_at[n] + gap_at[n]`. The right prime is not stored, because it is `p + g`.

**Why is it correct?** By the time the walk stores `gap_at[x]`, it has seen every prime `≤ x` and every neighbouring pair among them, in order. `best` is the largest of their gaps, and because it is replaced only on a strictly larger gap, `best_from` belongs to the first pair with that gap. That is exactly the answer for `n = x`, for every `x` from 2 to `N`. For `x = 0` and `x = 1` the arrays stay 0, which also prints `-1`.

Let's walk Example 1 with `N = 30`:

- `x = 2`: prime, but `last = 0`, so no gap yet. `last = 2`.
- `x = 3`: prime, gap `3 - 2 = 1 > 0`: record `best = 1`, `best_from = 2`.
- `x = 5`: gap 2 > 1: record `best = 2`, `best_from = 3`.
- `x = 7`: gap 2, not larger: no change.
- `x = 11`: gap 4 > 2: record `best = 4`, `best_from = 7`.
- `x = 13` to `23`: gaps 2, 4, 2, 4: no change.
- `x = 29`: gap 6 > 4: record `best = 6`, `best_from = 23`.

The stored values: `gap_at[10] = 2, from_at[10] = 3`; `gap_at[30] = 6, from_at[30] = 23`; `gap_at[3] = 1, from_at[3] = 2`; `gap_at[12] = 4, from_at[12] = 7`. We print `2 3 5`, `6 23 29`, `1 2 3`, `4 7 11`.

Now the tempting wrong turns.

The first is `>=` instead of `>`. Both find the largest gap, so it looks harmless. **But this gives the wrong answer!** For `n = 10`, `>=` lets the pair `(5, 7)` take over the tie with `(3, 5)`, and it prints `2 5 7`. The statement asks for the pair nearest km 1. When a problem has a tie rule, the comparison is part of the answer.

The second is reading the answer at `n - 1`, which is what you get if you think "the primes below `n`". For `n = 11` that reads the record after 10, `2 3 5`, and misses the pair `(7, 11)` that ends exactly at the end of the trip. The statement says "at km `n` or before", so the index is `n`.

The third is forgetting that 1 is not prime. A sieve that starts with every box marked "prime" must clear boxes 0 and 1 by hand. If 1 stays marked, the walk sees the "pair" `(1, 2)` with gap 1, and `n = 2` prints `1 1 2` instead of `-1`.

The fourth is measuring the gap as the numbers strictly between the 2 primes, `r - p - 1`. Between 7 and 11 that gives 3. The statement defines the drive as `r - p` km, so the gap is 4. Re-read what is measured before you code it.

**C++: a `vector<char>` sieve, then the walk.**

```cpp
vector<char> isP(N + 1, 1);
isP[0] = isP[1] = 0;
for (long long p = 2; p * p <= N; p++)
    if (isP[p])
        for (long long m = p * p; m <= N; m += p) isP[m] = 0;
vector<int> gapAt(N + 1, 0), fromAt(N + 1, 0);
int last = 0, best = 0, bestFrom = 0;
for (int x = 2; x <= N; x++) {
    if (isP[x]) {
        if (last > 0 && x - last > best) { best = x - last; bestFrom = last; }
        last = x;
    }
    gapAt[x] = best;
    fromAt[x] = bestFrom;
}
```

`p * p` is computed in `long long`. For `N = 10^6` it cannot overflow an `int` anyway, but the habit matters when the same code is reused with `N` near `2^31`. `vector<char>` takes 1 byte per number, so the sieve is about 1 MB.

**Java: the same with `boolean[]` and `int[]`.**

```java
boolean[] composite = new boolean[N + 1];
composite[0] = composite[1] = true;
for (long p = 2; p * p <= N; p++)
    if (!composite[(int) p])
        for (long m = p * p; m <= N; m += p) composite[(int) m] = true;
int[] gapAt = new int[N + 1], fromAt = new int[N + 1];
int last = 0, best = 0, bestFrom = 0;
for (int x = 2; x <= N; x++) {
    if (!composite[x]) {
        if (last > 0 && x - last > best) { best = x - last; bestFrom = last; }
        last = x;
    }
    gapAt[x] = best;
    fromAt[x] = bestFrom;
}
```

A new `boolean[]` is all `false`, so it is natural to store "composite" and clear nothing; only 0 and 1 are set by hand. The 3 arrays of `10^6 + 1` entries take about 9 MB, well inside 256 MB.

## Writing The Solution

If the walk is clear, this part is short. Sanity checks first:

- Does the sieve clear 0 and 1, and start crossing at `p · p`?
- Is the sieve sized to the largest `n`, with `N + 1` boxes?
- Does the record change only on a strictly larger gap?
- Is `gap_at[x]` stored at every `x`, not only at primes?
- Is the answer read at `n`, not at `n - 1`?
- Does a stored gap of 0 print `-1`?
- Is the output built in 1 buffer, since there can be 5 · 10^4 lines?

[[code-tabs]]

All 5 programs read every question first, sieve once up to the largest `n`, run the walk once, and then answer every question with 1 lookup. C++, C and JavaScript use 1 byte per sieve box; Java uses a `boolean[]`; Python uses a `bytearray` and crosses out each prime's multiples with 1 slice assignment, which keeps the sieve fast. Java collects the output in a `StringBuilder`, and C++ in a `string`, so 5 · 10^4 lines are written at once.

## Testing / Reflection

Let's run the code on Example 1 and watch the 4 records appear, and then the 4 lookups.

[[visual:dhaba-gap-dry-run]]

The walk up to 30 sets new records at `(2, 3)`, `(3, 5)`, `(7, 11)` and `(23, 29)`. The ties at `(5, 7)`, `(13, 17)` and `(19, 23)` change nothing. Each question then reads 1 stored record.

**Time complexity:** O(N log log N + q). The sieve is about `N · log log N` steps, the walk is `N` steps, and each question is O(1). For `N = 10^6` and `q = 5 · 10^4` that is a few million steps, against about `1.5 · 10^11` for the brute force.

**Space complexity:** O(N) for the sieve and the 2 prefix arrays.

Interesting observations:

- **A prefix maximum answers "best so far" questions in O(1).** It is the max version of the prefix sum.
- **The record changes rarely.** Up to 10^6 it changes only 18 times: 1, 2, 4, 6, 8, 14, 18, 20, 22, 34, 36, 44, 52, 72, 86, 96, 112 and 114. So you could also store only those 18 records and binary search the last one with `r ≤ n`.
- **Prime gaps grow slowly.** Up to 10^6 the average gap is about `10^6 / 78498`, close to 13, and the largest is 114.
- **"Up to `n`" bites only at primes.** The answer changes only at a prime `n`, so that is where tests must look.
- **Crossing from `p · p`** saves work and keeps the sieve at about `N · log log N`.

How we tested it:

- The brute force, a fresh sieve per question, checked every small test and the samples.
- Tests with `n` on a record prime and 1 below it catch reading the answer at `n - 1`.
- Tests just before a new record, where several pairs tie with the record gap, catch `>=`.
- Many questions with `n` from 1 to 6 catch 1 marked as prime.
- Every expected line compares the gap itself, so `r - p - 1` fails at once.
- Tests with 5 · 10^4 questions of `n = 10^6` check the speed and the largest output.

Common mistakes:

- Leaving 1 marked as prime.
- Using `>=` and printing the last pair of a tie.
- Answering with the primes below `n`.
- Measuring a gap as `r - p - 1`.
- Sieving again for every question.
- Printing line by line with a slow output method in Java.

Related problems in this chapter: `prime-count-queries` (the same sieve, then a prefix **count** of primes), `segmented-prime-count` (primes in a window far beyond 10^6, with a segmented sieve), and `largest-common-step` (a gcd problem that also folds 1 running value over a list).

Interview follow-ups:

- **What if each question gives a range `[l, r]` and asks for the largest gap with both primes inside it?** A prefix maximum no longer works. Store the gaps in an array and use a sparse table for range maximum, with the first index on ties.
- **What if `n` goes up to `10^7`?** The same plan works, but memory matters: use 1 byte or 1 bit per sieve box, and store only the records (22 of them up to `10^7`) instead of 2 arrays of `10^7` ints.
- **What if the question is the smallest gap instead?** Every gap after `(2, 3)` is at least 2, and `(3, 5)` reaches it, so the answer is fixed after km 5. Sometimes the twist makes the problem easier.
- **What if the dhabas stood at numbers with exactly 2 prime factors instead?** Change the sieve to count prime factors, as in `exactly-k-prime-factors`, and keep the same walk.
- **How would you answer the questions without storing an array per `n`?** Sort the questions, walk once, and answer each question when the walk reaches its `n`: the offline version.

**Revision card:** 1 sieve to the largest `n`; walk `x = 2..N` with `last`, `best`, `best_from`; record only on `>`; store at every `x`; answer = the value at `n`; 0 → `-1`.

**When every question cuts the same list at a different point, build the running answer once for every cut, and each question becomes 1 lookup.**
