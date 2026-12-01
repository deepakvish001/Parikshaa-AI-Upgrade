## Problem

**For every number `i` from 1 to `n`, Madhav writes all the divisors of `i`. Answer `q` questions: for each `n` (up to `10^12`), print `d(1) + d(2) + ... + d(n)`, the total number of divisors he writes.**

```
Input:
4
4
10
1
6

Output:
8
27
1
14
```

For `n = 4`, the numbers 1, 2, 3, 4 have 1, 2, 2 and 3 divisors, so Madhav writes `1 + 2 + 2 + 3 = 8` of them. For `n = 10` he writes 27, for `n = 1` only 1, and for `n = 6` he writes 14.

## Understand The Problem

Let's not jump to code. First, let's be sure what `d(i)` is and what is being added.

`d(i)` is **the number of divisors** of `i`: how many whole numbers from 1 to `i` divide `i` with no remainder. Here are the first 10:

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| divisors | 1 | 1 2 | 1 3 | 1 2 4 | 1 5 | 1 2 3 6 | 1 7 | 1 2 4 8 | 1 3 9 | 1 2 5 10 |
| d(i) | 1 | 2 | 2 | 3 | 2 | 4 | 2 | 4 | 3 | 4 |

The answer for `n = 10` is the sum of the last row: `1 + 2 + 2 + 3 + 2 + 4 + 2 + 4 + 3 + 4 = 27`. So the question is **the total number of entries in this whole table**, from column 1 to column `n`.

It looks like the earlier chapter problems where we count the divisors of 1 number. It is not the same task. There, 1 number of size `10^12` takes about `10^6` steps by trying divisors up to its square root. Here we need the divisor count of **every** number up to `10^12`, added up. Doing the old job for each of them would be about `10^12 · 10^6` steps. We need a completely different way to look at the table.

> **Note:** Before you code a "sum over all `i`" problem, check the size of `n`. If `n` is up to `10^6` or `10^7`, a sieve that computes `d(i)` for every `i` is the tool. If `n` is up to `10^12`, you cannot even store 1 value per `i`, so the answer must come from a formula that skips most `i` entirely.

The shape of the solution, before we know it:

```
read q -> for each n: about sqrt(n) cheap steps -> print 1 number per question
```

### Questions about the input

- How many questions? **From 1 to 10.** Few questions, but each `n` is huge.
- How big is `n`? **From 1 to `10^12`.** That does not fit in a 32-bit `int`, so read it as `long long` (C++) or `long` (Java).
- Can the same `n` appear twice? **Yes.** Print its answer each time.
- Are the `n` values sorted? **No.** Each question stands alone.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- Can an answer be 0? **No.** `d(1) = 1`, so every answer is at least 1.
- How big can an answer get? A number around `n` has on average about `ln n` divisors, so the total is close to `n · ln n`. For `n = 10^12` the exact answer is `27785452449086`, about `2.8 · 10^13`. **That needs 64 bits.** Even the partial sum we will use, about `1.4 · 10^13`, is far past `2,147,483,647`, the largest `int`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** `n = 4` → `8`.

**Why this example?** It is small enough to list every divisor: 1; 1, 2; 1, 3; 1, 2, 4. It is also the first `n` where the square root is 2, which matters later.

**Example 2:** `n = 10` → `27`.

**Why this example?** It is the table above. It is big enough that the pattern in the columns becomes visible, and small enough to check every entry.

**Example 3:** `n = 15`, `16`, `17` → `45`, `50`, `52`.

**Why this example?** 16 is a perfect square. A method based on the square root of `n` has its root jump from 3 to 4 exactly here. Since `d(16) = 5` (1, 2, 4, 8, 16) and `d(17) = 2`, the answers must grow by 5 and then by 2. If a formula breaks at squares, this example shows it.

**Example 4:** `n = 1` → `1`.

**Why this example?** It is the smallest input. Only the number 1, with its 1 divisor. A loop that starts at 2, or a square root step that returns 0, fails here.

Let's start from `i = 1` and answer Example 2 by hand, the way Madhav would, row by row:

- `i = 1`: divisor 1. Total so far 1.
- `i = 2`: divisors 1, 2. Total 3.
- `i = 3`: divisors 1, 3. Total 5.
- `i = 4`: divisors 1, 2, 4. Total 8. (That is the answer for Example 1.)
- `i = 5`: 1, 5. Total 10.
- `i = 6`: 1, 2, 3, 6. Total 14.
- `i = 7`: 1, 7. Total 16.
- `i = 8`: 1, 2, 4, 8. Total 20.
- `i = 9`: 1, 3, 9. Total 23.
- `i = 10`: 1, 2, 5, 10. Total 27.

That works, but it walks every `i`, and for each `i` it hunts for divisors. Now let's look at the same table **by divisor instead of by number**. Which numbers did the divisor 1 appear next to? All 10 of them. The divisor 2? Next to 2, 4, 6, 8, 10: 5 times. The divisor 3? Next to 3, 6, 9: 3 times. Let's write it all:

| divisor k | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| appears next to | 1..10 | 2 4 6 8 10 | 3 6 9 | 4 8 | 5 10 | 6 | 7 | 8 | 9 | 10 |
| times | 10 | 5 | 3 | 2 | 2 | 1 | 1 | 1 | 1 | 1 |

The bottom row adds to `10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27`. Same answer, counted the other way round.

Observations:

- **The divisor `k` appears once for every multiple of `k` up to `n`.** The multiples are `k, 2k, 3k, ...`, and the last one is at most `n`, so there are `⌊n / k⌋` of them. In code that is the integer division `n / k`.
- **So the answer is `n / 1 + n / 2 + ... + n / n`.** This is the same "for every `d`, walk its multiples" idea that builds a divisor sieve, except that we only need how many multiples there are, not where they are.
- **Each written divisor is a pair.** Madhav writing `k` next to `i` means `i = k · m` for some whole `m`. So every entry in the table is a pair `(k, m)` of positive whole numbers with `k · m ≤ n`. The answer is **the number of such pairs**.
- **The quotients `n / k` repeat a lot.** For `n = 10` the row `10, 5, 3, 2, 2, 1, 1, 1, 1, 1` has only 5 different values. Most of the work for large `k` is adding 1 again and again.

**A wrong turn first.** The chapter just taught a sieve that computes `d(x)` for every `x` up to `N` in `O(N log N)`: for each `k`, walk its multiples and add 1 to each. So the hand moves by itself: sieve `d` up to `n`, then add it up. For `n = 10^6` that works fine. **But for `n = 10^12` it cannot even start.** The array alone would need `10^12` entries, about 4 terabytes as `int`, and the walk would be about `10^12 · 28` steps. **Lesson: a sieve gives a value for every `x` in a range you can store. When the range is far too big to store, look for a way to count without visiting every `x`.**

**A second wrong turn.** Someone writes the answer as `n / 1 + ... + n / n` and then thinks: "`n / k` is 1 for every `k` above `n / 2`, so I can stop at `n / 2` and add the rest at once." That is a good instinct, but it only removes half the work: still `5 · 10^11` divisions. **Lesson: skipping the easy half is not enough. We need to skip all but about `√n` of the terms.**

### Brute force

The plain way uses the formula we just found:

```
for each question n:
    total = 0
    for k = 1 .. n:
        total += n / k
    print total
```

It is clearly correct: each `k` contributes exactly the number of its multiples up to `n`, and every written divisor is counted once, by the `k` that it is.

How slow is it? It does `n` divisions per question. With `n = 10^12` and 10 questions that is `10^13` divisions. A fast computer does about `10^9` simple steps per second, and a 64-bit division is slower than a simple step. So 1 question alone needs many minutes, while the limit is 1 second for C++. It is a fine checker for `n` up to about `10^6`, and that is how our tests use it.

Where is the waste? Look at the bottom row of the second table again: `10, 5, 3, 2, 2, 1, 1, 1, 1, 1`. The large values sit at small `k`, and the large `k` all give tiny values that repeat. The brute force pays 1 division for every one of those repeated small values.

### Optimal

Let's think of the pairs as points on a grid. Put `k` on one axis and `m` on the other. Every pair with `k · m ≤ n` is a point under the curve `k · m = n`. For `n = 10`, here is the grid; a `#` marks a pair with `k · m ≤ 10`:

```
m = 10  #
m = 9   #
m = 8   #
m = 7   #
m = 6   #
m = 5   # #
m = 4   # #
m = 3   # # #
m = 2   # # # # #
m = 1   # # # # # # # # # #
        k=1 2 3 4 5 6 7 8 9 10
```

There are 27 marks. The brute force counts them column by column: column `k` has `n / k` marks.

Now the key fact. Let `s` be **the integer square root** of `n`: the largest whole number with `s · s ≤ n`. For `n = 10`, `s = 3`.

**In every pair with `k · m ≤ n`, at least one of `k` and `m` is at most `s`.** Why? If both were bigger than `s`, both would be at least `s + 1`, so `k · m ≥ (s + 1) · (s + 1) > n`, because `s` was the largest number whose square fits. That pair would not be under the curve.

So every mark lies in one of 2 strips:

- **Strip A:** the columns `k = 1..s`. Column `k` has `n / k` marks, so strip A has `n / 1 + n / 2 + ... + n / s` marks. Call this sum `half`.
- **Strip B:** the rows `m = 1..s`. The grid is symmetric (swap `k` and `m`), so strip B also has `half` marks.

Adding the 2 strips counts some marks twice: those in both strips, with `k ≤ s` **and** `m ≤ s`. That is the `s` by `s` square in the corner. Every point in it has `k · m ≤ s · s ≤ n`, so all `s · s` of them are marks. By inclusion and exclusion:

```
answer = half + half - s * s = 2 * half - s * s
where half = n/1 + n/2 + ... + n/s
```

Let's walk Example 2, `n = 10`, `s = 3`:

- `half = 10 / 1 + 10 / 2 + 10 / 3 = 10 + 5 + 3 = 18`.
- `answer = 2 · 18 - 3 · 3 = 36 - 9 = 27`.

It matches. On the grid: strip A is columns 1 to 3 with `10 + 5 + 3 = 18` marks. Strip B is rows 1 to 3: row 1 has 10 marks, row 2 has 5 and row 3 has 3, also 18. The corner square `k, m ≤ 3` has 9 marks, all of them in both strips.

Example 1, `n = 4`, `s = 2`: `half = 4 + 2 = 6`, `answer = 12 - 4 = 8`. Correct.

Example 3 checks the jump at a square. `n = 15`: `s = 3`, `half = 15 + 7 + 5 = 27`, `answer = 54 - 9 = 45`. `n = 16`: `s = 4`, `half = 16 + 8 + 5 + 4 = 33`, `answer = 66 - 16 = 50`. `n = 17`: `s = 4`, `half = 17 + 8 + 5 + 4 = 34`, `answer = 68 - 16 = 52`. The differences are 5 and 2, exactly `d(16)` and `d(17)`. When `s` grows by 1, `half` gets a new term and the subtracted square grows, and the 2 changes balance out.

Example 4, `n = 1`: `s = 1`, `half = 1`, `answer = 2 - 1 = 1`.

**Computing `s` safely.** In Python, `math.isqrt(n)` returns the exact integer square root of any whole number. In C++ and Java, `sqrt` works on floating point numbers, which round. For `n` up to `10^12` the floating result is close, but a rounding of `999999.99999...` down to `999999` instead of `1000000` would make `s` wrong by 1 and the answer wrong by a lot. The safe habit is to take the floating root as a first guess and then fix it with whole-number checks:

```cpp
long long s = (long long)sqrtl((long double)n);
while (s > 0 && s * s > n) s--;
while ((s + 1) * (s + 1) <= n) s++;
```

After the 2 loops, `s * s ≤ n < (s + 1) * (s + 1)` holds for sure. Each loop runs at most once or twice. With `n ≤ 10^12`, `(s + 1) * (s + 1)` is about `10^12`, far inside 64 bits.

> **Note:** The integer square root is the one place where floating point sneaks into an integer problem. Whenever you write `sqrt` for a whole-number bound, add the 2 fix-up loops, or use an exact function such as Python's `math.isqrt`. It costs 2 lines and removes a whole class of wrong answers near perfect squares.

**C++.**

```cpp
long long s = isqrt_ll(n);
long long half = 0;
for (long long k = 1; k <= s; k++) half += n / k;
long long ans = 2 * half - s * s;
```

Every variable is `long long`: `n` is up to `10^12`, `half` up to about `1.4 · 10^13`, and `s * s` up to `10^12`. The loop runs `s ≤ 10^6` times.

**Java.**

```java
long s = isqrt(n);
long half = 0;
for (long k = 1; k <= s; k++) half += n / k;
long ans = 2 * half - s * s;
```

The same 4 lines with `long`. A Java `int` here would not crash; it would wrap around and quietly print a wrong number, so the type has to be right from the start.

**Why is it correct?** Every divisor Madhav writes is a pair `(k, m)` with `k · m ≤ n`, and every such pair is exactly 1 written divisor (the divisor `k` of the number `k · m`). So the answer is the number of these pairs. Every pair has `k ≤ s` or `m ≤ s`, so it is in strip A or strip B. The pairs in both are exactly the `s · s` pairs with `k, m ≤ s`. Inclusion and exclusion gives `|A| + |B| - |A and B| = 2 · half - s · s`.

**Another way to get `O(√n)`: group equal quotients.** The values `n / k` change only about `2√n` times as `k` goes from 1 to `n`. For a given `k`, the largest `k'` with the same quotient is `k' = n / (n / k)`. So we can add a whole block at once:

```
k = 1
while k <= n:
    v = n / k
    last = n / v
    total += v * (last - k + 1)
    k = last + 1
```

For `n = 10`: the blocks are `k = 1` (value 10), `k = 2` (5), `k = 3` (3), `k = 4..5` (2, twice) and `k = 6..10` (1, five times). `10 + 5 + 3 + 4 + 5 = 27`. This loop runs about `2√n` times, twice the hyperbola loop, so we prefer the hyperbola formula here. But the block trick is worth knowing: it also works for sums like `f(1) · (n / 1) + f(2) · (n / 2) + ...` where the 2 strips are not symmetric, and it appears often in harder problems.

**Complexity boxes.** The brute force is `O(n)` per question. Can we do `O(log n)`? Not with what this chapter knows; the sum has no simple closed form. `O(√n)` is about `10^6` per question, `10^7` in all for 10 questions, and that runs in well under a second in C++ and Java. In Python it is about 1 second at the limits, which is why `q` is at most 10 here.

## Writing The Solution

If the grid and the 2 strips are clear, the code is short. Sanity checks first:

- Is `n` read as a 64-bit number?
- Is `s` the exact integer square root, with `s * s ≤ n < (s + 1) * (s + 1)`?
- Does the loop run `k = 1..s`, including `s` itself?
- Is the answer `2 * half - s * s`, with the whole square, not just `s`?
- Are `half`, `s * s` and the answer all 64-bit?
- Is each answer printed on its own line, in the order of the questions?

**What overflow looks like.** For `n = 10^12`, `half` is `14392726224543`. If `half` is an `int`, it wraps around many times as it grows, and ends at `290815647`. The program then prints `2 · 290815647 - 10^12 = -999418368706`, a negative count of divisors. Nothing crashes and nothing warns. A test with a large `n` is the only way to see it, which is why our hidden tests have `n` near `10^12`, and also `n = 2 · 10^8`, where even the final answer `3853652258` alone no longer fits in an `int`.

**What the `s` instead of `s · s` slip looks like.** The answer `2 · half - s` subtracts only the `s` diagonal pairs `(k, k)`. For `n = 1, 2, 3` we have `s = 1`, where `s = s · s`, so the slip gives the right answer by luck. For `n = 4` it prints `12 - 2 = 10` instead of 8. For `n = 10^12` it prints `28785451449086`, too big by exactly `s · s - s = 999999000000`. Small tests that only use `n < 4` would miss it, so our tests include `n = 4` on its own.

**Test it against the brute force.** A short script that tries every `n` from 1 to 2000 and compares `2 · half - s · s` with `n / 1 + ... + n / n` catches both slips above at once, and also any off-by-one in the square root. The overflow needs a large `n` on purpose.

**About Python speed.** With `q = 10` and `n = 10^12`, the Python solution does `10^7` divisions. A plain `for` loop with `half += n // k` takes about 0.15 seconds per question on a typical machine. The reference uses `sum(map(n.__floordiv__, range(1, s + 1)))`, which does the same divisions inside built-in functions and is about 1.5 times faster. Both are correct; the faster one leaves more room under the limit.

[[code-tabs]]

The C++ and Java code match line by line: read `q`, and for each `n` compute `s` with the fixed-up square root, add `n / k` for `k = 1..s`, and print `2 · half - s · s`. The C version is the same program with `scanf` and `printf`. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about `9 · 10^15` exactly. Our answers stay below `3 · 10^13`, so plain numbers are safe, and `Math.floor(n / k)` gives the exact quotient because the true quotient is never closer than `1 / k` to the next whole number.

## Testing / Reflection

Let's run the code on Sample 1. For each question we watch the integer square root `s`, the sum `half` over the first strip, and the answer.

[[visual:divisor-total-dry-run]]

The 4 questions give `s = 2, 3, 1, 2`, `half = 6, 18, 1, 9`, and the answers `12 - 4 = 8`, `36 - 9 = 27`, `2 - 1 = 1` and `18 - 4 = 14`.

**Time complexity:** `O(√n)` per question for the loop, plus `O(1)` for the square root, so `O(q · √n)` in all. For `q = 10` and `n = 10^12` that is `10^7` divisions, against `10^13` for the brute force.

**Space complexity:** `O(1)`. We never store a value per number; that is the whole point.

Interesting observations:

- **Counting by divisor instead of by number turns a hard sum into an easy one.** `d(i)` is irregular, but "how many multiples of `k`" is just `n / k`.
- **A divisor of `i` is a pair `(k, m)` with `k · m = i`.** Counting such pairs under a curve is a picture you will use again for many divisor problems.
- **The square root splits every pair.** One of `k` and `m` is always at most `√n`. The same fact is why trial division only needs to test divisors up to `√n`.
- **Inclusion and exclusion fixes double counting.** 2 strips overlap in a square, and the square has `s · s` points, not `s`.
- **The answer grows like `n · ln n`.** So a question about all numbers up to `10^12` gives an answer near `10^13`, and the type must follow.

How we tested it:

- The brute force, `n / 1 + ... + n / n`, checked every test with `n` up to `10^6`.
- `n = 1, 2, 3` check the smallest roots; `n = 4` breaks subtracting `s`.
- `n` just below, at and above perfect squares, such as 8, 9, 10, 24, 25, 26 and `999998000001 = 999999^2`, check the square root and its fix-up.
- `n` near `10^12` and `n = 2 · 10^8` and `3 · 10^8` catch an `int` sum.
- 10 questions with `n` near `10^12` catch the loop over every `k`.

Common mistakes:

- Looping `k` all the way to `n`.
- Subtracting `s` or forgetting the overlap entirely.
- Keeping `half` in a 32-bit `int`.
- Using a floating `sqrt` without checking `s * s ≤ n < (s + 1) * (s + 1)`.
- Stopping the loop at `k < s` instead of `k ≤ s`, which drops the column `k = s`.

Related problems in this chapter: `divisor-count-and-sum` (the sieve that gives `d(x)` for every `x` up to `10^6`, which is the right tool when `n` is small enough to store), `prime-count-queries` (a sieve with prefix counts), and `odd-divisor-numbers-in-range` (the exact integer square root again, for `n` up to `10^18`).

Interview follow-ups:

- **What if you need `σ(1) + σ(2) + ... + σ(n)`, the sum of all divisors?** Each divisor `k` is written `n / k` times, so the answer is `1 · (n / 1) + 2 · (n / 2) + ... + n · (n / n)`. The 2 strips are no longer symmetric, so use the block trick: in a block where `n / k = v`, add `v` times the sum of the `k` values in the block, which is a simple arithmetic series. It grows like `n^2`, so for `n = 10^12` it needs 128-bit numbers or a modulus.
- **What if `q` were `10^5`?** `10^5 · 10^6 = 10^11` steps is too much. You would need answers for many `n` at once, for example by sorting the questions, or a method that is faster than `O(√n)` per question.
- **What if you want the count of pairs with `k · m ≤ n` and `k < m`?** That is `(answer - s) / 2`: remove the `s` pairs with `k = m`, then each remaining pair appears in both orders.
- **What if the question is the count of `(a, b, c)` with `a · b · c ≤ n`?** Fix `a` and count pairs `b · c ≤ n / a` with this same method. Summing over `a` with the block trick gives about `O(n^(2/3))`.

**Revision card:** answer = number of pairs `k · m ≤ n` = `n / 1 + ... + n / n`; `s = isqrt(n)`; `half = n / 1 + ... + n / s`; answer = `2 · half - s · s`; `O(√n)` per question; 64-bit; fix the square root with 2 loops.

**When a sum over all numbers up to `n` is too long to walk, count the same things from the other side: here, by divisor instead of by number, and then by the smaller side of each pair.**
