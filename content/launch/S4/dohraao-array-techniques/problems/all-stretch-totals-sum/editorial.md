## Problem

**Given `n` integers `a[1..n]` (some can be negative), add up the totals of all `n · (n + 1) / 2` stretches `a[l..r]`, and print that grand sum modulo 10^9 + 7, as a number from 0 to 10^9 + 6.**

```
Input:
5
4 -1 3 -2 5

Output:
48
```

There are 15 stretches of the 5 days. Their totals are 4, 3, 6, 4, 9 (starting on day 1), -1, 2, 0, 5 (starting on day 2), 3, 1, 6 (starting on day 3), -2, 3 (starting on day 4) and 5 (day 5 alone). Their sum is `26 + 6 + 10 + 1 + 5 = 48`.

## Understand The Problem

This is a checkpoint problem, so the statement does not name the tool. Let's first be exact about what we add, and what we print.

A **stretch** is any block of days in a row, `l..r` with `l ≤ r`. With `n` days there are `n` choices of a 1-day stretch, `n - 1` of a 2-day stretch, and so on down to 1 stretch of `n` days. That is `n + (n - 1) + ... + 1 = n · (n + 1) / 2` stretches. For `n = 5`, 15. For `n = 2 · 10^5`, about **2 · 10^10** stretches.

The auditor adds the totals of **all** of them. So the grand sum is a sum of sums: first a total per stretch, then a total of totals.

Then there is the output. The grand sum can be enormous, so we print it **modulo 10^9 + 7**. And it can be **negative**, because amounts can be negative. The statement fixes exactly which number to print: the remainder `R` with `0 ≤ R < 10^9 + 7`. So a grand sum of -8 is printed as `1000000007 - 8 = 999999999`, never as -8. This is the mathematical remainder, and it is **not** what the `%` operator gives for negative numbers in C++ or Java.

Some details that change the code:

- **Amounts can be negative,** so stretch totals and the grand sum can be negative.
- **The answer is always between 0 and 10^9 + 6.**
- **The numbers in between are huge.** We will see that one day can add about 10^19, more than a 64-bit integer holds.

The shape of the solution, before we know it:

```
read a -> find the grand sum of all stretch totals, reducing modulo 10^9 + 7 on the way -> print a value in 0..10^9 + 6
```

> **Note:** When a statement says "print it modulo M", read 2 things at once: the true value is too big to keep, and you must keep every intermediate value small. Plan where the remainders are taken before you write any loop.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is an amount? **From -10^9 to 10^9.**
- How many stretches? **`n · (n + 1) / 2`, up to about 2 · 10^10.** We cannot even list them in time, let alone add each one up.

### Questions about the output

- Can the grand sum be negative? **Yes.** Then we print it plus a multiple of 10^9 + 7 that brings it into 0..10^9 + 6.
- Can the answer be 0 when the grand sum is not 0? **Yes,** when the grand sum is a multiple of 10^9 + 7. Our tests include a grand sum of exactly 10^9 + 7 and one of exactly -(10^9 + 7).
- Is the output unique? **Yes.** The range 0..10^9 + 6 fixes it.

Now we know what to compute. Let's find the way.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `4 -1 3 -2 5` → `48`.

**Why this example?** It is small enough to list all 15 stretches, it mixes gains and losses, and the grand sum stays positive, so we can check our counting without the modulo getting in the way.

**Example 2:** `-5 1` → `999999999`.

**Why this example?** The 3 stretches total -5, -4 and 1, so the grand sum is -8. The answer is `1000000007 - 8`. A program that trusts `%` in C++ or Java prints -8 here.

**Example 3:** `1000000000 1000000000 1000000000` → `999999937`.

**Why this example?** The grand sum is 10^10, bigger than 10^9 + 7, so the remainder really matters: `10^10 - 9 · 1000000007 = 999999937`. It also hints at the size problem: with more days, each 10^9 is counted many more times.

Let's start from day 1 on Example 1 and list the stretches by their start:

- Start on day 1: `4`, `4 - 1 = 3`, `3 + 3 = 6`, `6 - 2 = 4`, `4 + 5 = 9`. Sum 26.
- Start on day 2: `-1`, `2`, `0`, `5`. Sum 6.
- Start on day 3: `3`, `1`, `6`. Sum 10.
- Start on day 4: `-2`, `3`. Sum 1.
- Start on day 5: `5`. Sum 5.

Grand sum: `26 + 6 + 10 + 1 + 5 = 48`. Notice we did not add each stretch from scratch: for a fixed start, each new stretch is the previous one plus 1 more day. That is already a speed-up over the most naive way.

Now look at the same list from a different side. How many times did the amount of day 3, which is 3, enter the grand sum? It is in every stretch that starts on day 1, 2 or 3 and ends on day 3, 4 or 5. That is `3 · 3 = 9` stretches. So day 3 adds `3 · 9 = 27` to the grand sum, whatever else happens. Keep that thought: it is the whole solution.

### Brute force

The most direct program follows the statement word by word: for every stretch, add up its days, then add that total.

```
grand = 0
for l = 1 to n:
    for r = l to n:
        t = a[l] + ... + a[r]
        grand = grand + t
```

That is O(n^3): 2 · 10^10 stretches, each up to 2 · 10^5 days long. Hopeless.

The hand run above showed the first fix. For a fixed `l`, keep a **running total** as `r` grows: the stretch `l..r` is the stretch `l..r - 1` plus `a[r]`.

```
grand = 0
for l = 1 to n:
    run = 0
    for r = l to n:
        run = run + a[r]
        grand = grand + run
```

This is our `brute.py`, and it is clearly correct: it visits every stretch once, and `run` is exactly its total. It does 1 addition per stretch, so `n · (n + 1) / 2` steps: about **2 · 10^10 for n = 2 · 10^5**. Even C++ at about 10^9 simple steps per second needs 20 seconds, with a limit of 1 second. In our tests, this program in C++ ran more than 30 seconds without finishing.

The reason is plain: the answer is about stretches, and there are about `n^2 / 2` of them. **Any solution that touches every stretch is too slow.** We need to add up all their totals without visiting them one by one.

> **Note:** If the number of objects you would loop over (here, stretches) is already above about 10^8, no trick inside the loop can save you. You must change what you loop over.

### Optimal

Now let's recognise the pattern. The clues in the statement:

- **Clue 1: "the total of every stretch", then "add all those totals".** A sum over all subarrays. Every amount is inside many stretches, and the grand sum adds it once for each of them.
- **Clue 2: the number of stretches is about `n^2 / 2`, far too many.** So we cannot loop over stretches. We can loop over **days**, only `n` of them.
- **Clue 3: addition can be reordered.** The grand sum is just a big pile of `a[i]` values. We can group the pile by day instead of by stretch.

Together these point to the **contribution technique**: instead of "for every stretch, add its days", ask "for every day, how many stretches contain it?" If day `i` is inside `c[i]` stretches, it appears `c[i]` times in the pile, so:

```
grand sum = a[1] · c[1] + a[2] · c[2] + ... + a[n] · c[n]
```

So it all comes down to counting `c[i]`. In the subarrays chapter we counted subarrays by their 2 ends; let's do the same here.

A stretch `l..r` contains day `i` exactly when `l ≤ i ≤ r`. The 2 ends are chosen **independently**:

- The left end `l` can be any of the days `1, 2, ..., i`: **`i` choices**.
- The right end `r` can be any of the days `i, i + 1, ..., n`: **`n - i + 1` choices**.

Every pair (left end, right end) gives a different stretch that contains day `i`, and every such stretch comes from 1 pair. So

```
c[i] = i · (n - i + 1)          (days numbered 1..n)
```

In 0-based code, where day `i` is at index `i` from 0 to `n - 1`, the same count is `(i + 1) · (n - i)`.

Let's check it on Example 1, with `n = 5`:

```
day i:      1    2    3    4    5
c[i]:       5    8    9    8    5      (1·5, 2·4, 3·3, 4·2, 5·1)
a[i]:       4   -1    3   -2    5
a[i]·c[i]: 20   -8   27  -16   25      sum = 48
```

48, the same as the hand count of all 15 stretches. The counts also add up to `5 + 8 + 9 + 8 + 5 = 35`, and that is the total length of all stretches: 5 stretches of length 1, 4 of length 2, 3 of 3, 2 of 4, 1 of 5, so `5 + 8 + 9 + 8 + 5 = 35`. A good self-check.

It helps to see the 9 stretches through day 3 of Example 1 as a small table. The rows are the left ends, the columns are the right ends, and every cell is 1 stretch:

```
            r = 3     r = 4     r = 5
l = 1       1..3      1..4      1..5
l = 2       2..3      2..4      2..5
l = 3       3..3      3..4      3..5
```

3 rows times 3 columns is 9 cells. There is no cell with `l = 4`, because a stretch that starts after day 3 cannot contain it, and no cell with `r = 2` for the same reason. This picture is the proof of the count in miniature: the stretches through day `i` form a full rectangle of `i` rows and `n - i + 1` columns.

There is a second check that needs no example at all. If every amount is 1, then every stretch total is its length, and the grand sum is the total length of all stretches. Our formula says it is `c[1] + c[2] + ... + c[n]`. For `n = 5` we got 35 above. The known closed form for the total length is `n · (n + 1) · (n + 2) / 6`, and `5 · 6 · 7 / 6 = 35`. The 2 agree, so the counts are right.

Notice the shape of `c[i]`: small at both ends, largest in the middle. Day 1 and day `n` are in only `n` stretches each, but the middle day is in about `n^2 / 4`. With `n = 2 · 10^5`, that is about **10^10 stretches**.

**Why is it correct?** The grand sum is the sum, over all stretches, of the sum of their days. Each term in it is some `a[i]`, counted once for each stretch that contains day `i`. Regrouping a finite sum by day does not change it. Day `i` is contained in exactly `i · (n - i + 1)` stretches, by the independent choice of the 2 ends. So the grand sum equals `Σ a[i] · i · (n - i + 1)`.

Now the arithmetic, which is where most wrong answers come from.

**Size.** One term `a[i] · c[i]` can be `10^9 · 10^10 = 10^19` in size. The largest 64-bit signed value is about `9.2 · 10^18`. So a single term can already overflow, before we even add the terms up. We must reduce **before** multiplying:

```
k = c[i] mod M          (c[i] is below 10^11, so it fits in 64 bits; k < M)
v = a[i] mod M, moved into 0..M - 1
term = v · k            (both below M, so the product is below 1.1 · 10^18: safe)
total = (total + term) mod M
```

Both factors are below `M = 10^9 + 7`, so their product is below about `1.0 · 10^18`, which fits. And `total + term` stays below `2 · 10^18`, which also fits.

**Sign.** In C++ and Java, `-5 % 1000000007` is `-5`, not `1000000002`. The `%` operator keeps the sign of the left side. So a negative amount gives a negative `v`, and the final `total` can be negative. The fix is the standard 1-liner:

```
v = (a[i] % M + M) % M
```

`a[i] % M` is in `-(M - 1)..M - 1`, adding `M` makes it `1..2M - 1`, and the last `% M` brings it into `0..M - 1`. Once every `v` is in `0..M - 1`, every `total` stays in `0..M - 1` as well. Python is different: its `%` already returns a value in `0..M - 1` for a positive `M`, which is why the Python reference can write `a[i] % MOD` directly.

Let's walk Example 2 with this arithmetic. `n = 2`, `a = -5 1`, `M = 1000000007`.

- Day 1: `c = 1 · 2 = 2`. `v = (-5 % M + M) % M = 1000000002`. `term = 1000000002 · 2 = 2000000004`. `total = 2000000004 % M = 999999997`.
- Day 2: `c = 2 · 1 = 2`. `v = 1`. `term = 2`. `total = (999999997 + 2) % M = 999999999`.

We print 999999999, which is `-8` moved into range. Without the `+ M` fix, day 1 would give `total = -10`, day 2 `-8`, and we would print -8.

Now the tempting wrong turns.

The first is the count. In 0-based code it is natural to think "there are `i` days before day `i`, so `i` choices on the left". **But this gives the wrong answer!** The left end can also be day `i` itself. With `i · (n - i)`, the first day gets 0 stretches and is ignored completely. On Example 1 the counts become 0, 4, 6, 6, 4 and the program prints 22 instead of 48. The lesson: count choices for an end **including** the day itself, and check on a tiny case like `n = 1`, where the answer must be `a[1]`.

The second wrong turn is to compute everything in 64-bit and take the remainder only once, at the end. On the samples it works, because the numbers are small. But with 7 · 10^4 days of 10^9, the middle terms are about `10^9 · 1.2 · 10^9 = 1.2 · 10^18` each, and their sum passes `9.2 · 10^18` long before the loop ends. In Java the `long` wraps silently. In C++ signed overflow is undefined behaviour. Either way the final remainder is garbage. The lesson: when the statement says "modulo", take the remainder **inside** the loop, after every multiplication and addition.

The third wrong turn is trusting `%` with negative numbers in C++ or Java, as shown above. It prints negative "remainders" like -8.

> **Note:** In C++ and Java, write `((x % M) + M) % M` every time `x` can be negative. In Python, `x % M` is already in `0..M - 1`. Mixing up the 2 rules is one of the most common reasons for a "wrong answer" on modular problems.

There is also another O(n) road, with **prefix sums**. The stretch `l..r` totals `pre[r] - pre[l - 1]`. For a fixed `r`, the sum over all `l` from 1 to `r` is `r · pre[r] - (pre[0] + pre[1] + ... + pre[r - 1])`. Keeping a running sum of the prefix sums gives every `r` in O(1), so the whole grand sum in O(n). It is correct and also fast, but it needs 2 running sums and more care with the modulo. The contribution formula is shorter and harder to get wrong. On Example 1, the prefix sums are `0 4 3 6 4 9`. For `r = 3`: `3 · pre[3] - (pre[0] + pre[1] + pre[2]) = 18 - 7 = 11`, which is the sum of the 3 stretches ending on day 3 (6, 2 and 3). Doing that for every `r` gives `4 + 2 + 11 + 3 + 28 = 48`, the same answer.

**C++: the contribution of each day, with both remainders fixed.**

```cpp
const long long MOD = 1000000007LL;
long long total = 0;
for (int i = 0; i < n; i++) {
    long long k = (long long)(i + 1) * (n - i) % MOD;
    long long v = (a[i] % MOD + MOD) % MOD;
    total = (total + v * k) % MOD;
}
cout << total << "\n";
```

The cast `(long long)(i + 1)` matters: `(i + 1) * (n - i)` in `int` would be up to 10^10 and overflow before it ever reaches `k`.

**Java: the same with `long`.**

```java
final long MOD = 1000000007L;
long total = 0;
for (int i = 0; i < n; i++) {
    long k = (long) (i + 1) * (n - i) % MOD;
    long v = (a[i] % MOD + MOD) % MOD;
    total = (total + v * k) % MOD;
}
System.out.println(total);
```

In Java, int overflow is defined (it wraps), so without the `(long)` cast the program would not crash, it would just compute a wrong count for the middle days.

## Writing The Solution

If the formula is clear, the code is a single loop. Sanity checks first:

- Is the count `(i + 1) · (n - i)` for 0-based `i`, so that day 0 and day `n - 1` get `n` stretches each?
- Is the count computed in 64 bits (a cast before the multiplication)?
- Is every amount moved into `0..M - 1` before it is multiplied?
- Are both factors below `M` when they are multiplied, so the product fits in 64 bits?
- Is the remainder taken inside the loop, not only at the end?
- Is the printed value in `0..10^9 + 6`, also for a negative grand sum?

[[code-tabs]]

All 5 programs add `a[i] · (i + 1) · (n - i)` for every day, modulo 10^9 + 7. C++, Java and C use 64-bit integers and reduce both factors first. JavaScript numbers are exact only up to 2^53, about 9 · 10^15, and `v · k` can reach 10^18, so the JavaScript program uses `BigInt` for the arithmetic. Python integers never overflow, and Python's `%` is already non-negative. Java reads with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch each day's share being added.

[[visual:every-stretch-dry-run]]

The counts are 5, 8, 9, 8 and 5. The shares are 20, -8, 27, -16 and 25, and the total moves 20, 12, 39, 23, 48. We print 48, the same as listing all 15 stretches by hand.

**Time complexity:** O(n). 1 pass over the days, with a constant number of multiplications and remainders per day. For `n = 2 · 10^5` that is about 2 · 10^5 steps, against about 2 · 10^10 for the running-total brute force.

**Space complexity:** O(n) to store the amounts, or O(1) extra if each amount is used while reading, as the C program does.

Interesting observations:

- **A sum over all subarrays is a sum over elements in disguise.** Count how many subarrays contain each element, and multiply.
- **The count is a product of 2 independent choices:** `i` left ends and `n - i + 1` right ends (1-based).
- **The middle elements weigh the most,** about `n^2 / 4` times, which is why the numbers get so big.
- **"Modulo" means "reduce as you go".** The true value and even single terms do not fit in 64 bits.
- **The sign of `%` is a language rule,** not a maths rule. C++ and Java keep the sign; Python does not.
- **The order of the days matters a lot.** Moving a big amount from the end to the middle multiplies its weight by about `n / 4`, so the same amounts in a different order give a very different grand sum.

How we tested it:

- The brute force, with a running total over every stretch, checked every small test.
- Tests whose grand sum is negative (all amounts negative, or a big negative middle) catch the negative remainder.
- Tests with 7 · 10^4 days of 10^9 make the sum without remainders pass 2^63 and catch the "mod only at the end" program.
- Tests whose grand sum is exactly 10^9 + 7 or -(10^9 + 7) must print 0.
- The 1-day tests, where the answer is the amount itself, catch the `i · (n - i)` count, which gives 0.
- Tests with `n = 2 · 10^5` make the brute force do about 2 · 10^10 steps.

How to spot this pattern next time, in a timed test:

- **"over all subarrays" or "every stretch" plus "add", "sum" or "count"** → do not loop over subarrays; ask what each element contributes.
- **"modulo 10^9 + 7"** → the true answer does not fit; reduce after every multiplication and addition.
- **negative values plus a modulus** → plan the sign fix before writing `%`.
- **a product of 2 counts up to `n`** → it reaches about `n^2 / 4`, so compute it in 64 bits.

Some of the small edge tests, with their answers worked out:

- `n = 1`, amount -1: the only stretch totals -1, so we print `1000000007 - 1 = 1000000006`.
- `n = 1`, amount -10^9: we print `1000000007 - 1000000000 = 7`.
- `n = 2`, amounts `1 -1`: the stretches total 1, 0 and -1, so the grand sum is 0.
- `n = 3`, amounts `333333333 2 0`: the counts are 3, 4 and 3, so the grand sum is `999999999 + 8 + 0 = 1000000007`, exactly the modulus, and we print 0.
- `n = 3`, amounts `-333333333 -2 0`: the grand sum is exactly `-1000000007`, and we print 0 again, not -0 and not 1000000007.

Common mistakes:

- Counting `i · (n - i)` stretches through 0-based day `i`.
- Computing `(i + 1) * (n - i)` in 32-bit.
- Multiplying `a[i]` by the count before reducing either of them.
- Taking the remainder only at the end.
- Printing a negative remainder from C++ or Java `%`.
- Looping over all stretches.
- Reading the amounts into `int` and writing `a[i] * (i + 1) * (n - i)`, so the first product is computed in 32 bits before anything is 64-bit.

Related problems in this chapter: `stretch-peak-in-band-count` (another "count over all stretches" question, where we count stretches with a property instead of adding their totals), `product-without-own-mod` (more modular arithmetic with care at every step), and `row-col-total-match` (precompute once, then answer cheaply).

Interview follow-ups:

- **What if you want the sum of all stretch totals of length exactly `k`?** Day `i` is then in `min(i, k, n - i + 1, n - k + 1)` such stretches (1-based); the same contribution idea works with that count.
- **What if you want the sum of the products of each pair `a[i] · a[j]` with `i < j`?** Keep a running sum of the earlier values: `a[j]` contributes `a[j] · (a[1] + ... + a[j - 1])`. Same spirit: each element's share, in O(n).
- **What if you want the sum of the maximums of all stretches?** Then each element's share is "how many stretches have me as their maximum", which needs the nearest bigger element on each side. That uses a stack, which comes later in the course.
- **What if the modulus is not prime, or there is no modulus and the answer must be exact?** The contribution formula is the same; for an exact answer you need 128-bit or big integers, because the grand sum can reach about 10^24.
- **What if you want the average of all stretch totals, as an exact fraction modulo 10^9 + 7?** Divide the grand sum by `n · (n + 1) / 2`. Division modulo a prime needs a modular inverse, which comes with number theory later in the course; the grand sum itself is exactly what we computed here.
- **What if the amounts change between questions?** Changing `a[i]` by `d` changes the grand sum by `d · i · (n - i + 1)`, in O(1).

**Revision card:** 0-based `a[i]` lies in `(i + 1) · (n - i)` stretches; answer `= Σ a[i] · (i + 1) · (n - i)`; reduce `k` and `v = (a[i] % M + M) % M` before multiplying, remainder every step; O(n).

**When the objects are too many to visit, flip the question: ask how often each small piece is used, and add up the pieces.**
