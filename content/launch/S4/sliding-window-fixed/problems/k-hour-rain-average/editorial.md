## Problem

**Given `n` hourly rain readings `r[1..n]`, a spell length `k` and a level `T`, count the spells of `k` hours in a row whose average reading is at least `T`.**

```
Input:
7 3 20
12 30 18 25 5 40 16

Output:
4
```

There are 5 spells of 3 hours: hours 1 to 3, 2 to 4, 3 to 5, 4 to 6 and 5 to 7. Their totals are 60, 73, 48, 70 and 61. A spell is heavy when its average is at least 20, that is when its total is at least `20 · 3 = 60`. Four totals reach 60, so we print 4. Note the first one: 60 is exactly enough, and "at least" includes it.

## Understand The Problem

Let's not jump to code. First, what exactly are we counting, and how many things are there to count?

A spell is **exactly `k` hours in a row**. If it starts at hour `s`, it covers `s, s + 1, ..., s + k - 1`. The last hour `s + k - 1` must exist, so `s + k - 1 ≤ n`, which means `s ≤ n - k + 1`. So there are **`n - k + 1` spells**. With `n = 7` and `k = 3` that is 5, as in the example.

Check the formula on the 2 ends, because this is where off-by-one bugs hide. With `k = n` there is 1 spell, the whole day: `n - n + 1 = 1`. With `k = 1` there are `n` spells, 1 per hour. Both ends agree.

Now the rule for "heavy". The average of a spell is its total divided by `k`. It can be a fraction, like 9.5. A spell is heavy when **average ≥ `T`**, and the statement says plainly that an average exactly equal to `T` counts.

The shape of the solution, before we know the details:

```
read r -> for every spell: is its average >= T? -> count the yes answers -> print the count
```

> **Note:** The output is a count, not a list. Even if every spell is heavy, we print 1 number. Even if none is, we print 0, never an empty line.

### Questions about the input

- How many hours? **From 1 to 2 · 10^5.**
- How long is a spell? **From 1 to `n`.** `k = n` is allowed, and then there is exactly 1 spell.
- How big is a reading? **From 0 to 10^9.** A dry hour is 0; a faulty sensor can send huge values.
- How big is `T`? **From 0 to 10^9.** `T = 0` makes every spell heavy, because a total is never negative.
- How big can a total get? **Up to `k · 10^9 = 2 · 10^14`.** That needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 readings of 10^9 make 3 · 10^9, more than an `int` holds (about 2.1 · 10^9).

### Questions about the output

- Is there always an answer? **Yes.** It is a count from 0 to `n - k + 1`.
- Do overlapping spells count separately? **Yes.** Hours 1 to 3 and hours 2 to 4 share 2 hours, but they are 2 different spells.
- Can the average be a fraction? **Yes,** and that is exactly why we will avoid computing it.

Each answer changes the code: the 64-bit type, the comparison operator, and the loop bounds.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few cases by hand first.

**Example 1:** `n = 7, k = 3, T = 20`, readings `12 30 18 25 5 40 16` → `4`.

**Why this example?** It has 5 spells, enough to see a pattern, and it has a spell whose average is exactly 20. A solution that uses `>` instead of `>=` prints 3 here.

**Example 2:** `n = 5, k = 2, T = 10`, readings `3 9 10 8 1` → `0`.

**Why this example?** No spell is heavy, so the answer is 0. Hours 2 to 3 have the average `(9 + 10) / 2 = 9.5`, very close to 10 but below it. If you computed the average with integer division and then compared with a strict rule, you could be fooled by that half.

**Example 3:** `n = 3, k = 2, T = 1000000000`, readings `1000000000 1000000000 999999999` → `1`.

**Why this example?** The numbers are at the top of the range. `T · k = 2000000000` is just below the `int` limit of 2147483647. Hours 1 to 2 reach exactly 2000000000, and hours 2 to 3 miss by 1. With 1 more hour in a spell, the totals would pass the `int` limit, and our hidden tests do exactly that.

Let's start from index 0 on Example 1 and add each spell by hand. In code the readings sit at indices 0 to 6, so the spell of hours 1 to 3 is indices 0 to 2.

- Hours 1 to 3: `12 + 30 + 18 = 60`. 60 ≥ 60, heavy.
- Hours 2 to 4: `30 + 18 + 25 = 73`. Heavy.
- Hours 3 to 5: `18 + 25 + 5 = 48`. Not heavy.
- Hours 4 to 6: `25 + 5 + 40 = 70`. Heavy.
- Hours 5 to 7: `5 + 40 + 16 = 61`. Heavy.

Four heavy spells. That is the brute force in words: for every spell, add `k` readings, compare, count.

Observations:

- **"Average ≥ `T`" is the same as "total ≥ `T · k`".** Multiply both sides by `k`, which is positive, and the direction of `≥` does not change. Now there is no division at all.
- **There are `n - k + 1` spells,** and every one must be checked, because any of them can be heavy.
- **2 neighbouring spells share `k - 1` hours.** Hours 1 to 3 and hours 2 to 4 share hours 2 and 3. Adding those again is wasted work.
- **All the numbers are whole.** If we keep them whole, the comparison is exact. Fractions only appear if we divide.

### Brute force

The plain way adds every spell from scratch.

```
need = T * k
count = 0
for s = 1 to n - k + 1:
    total = 0
    for j = s to s + k - 1:
        total = total + r[j]
    if total >= need: count = count + 1
print count
```

This is clearly correct: it looks at every spell and uses the exact rule. It is our `brute.py`, and it checks every small test.

How slow is it? It does `n - k + 1` spells of `k` additions each, so `(n - k + 1) · k` additions. For `k = 1` that is `n`, and for `k = n` it is also `n`. The worst is in the middle, near `k = n / 2`: about `(n / 2) · (n / 2) = n^2 / 4`. For `n = 2 · 10^5` that is **10^10 additions**. Fast C++ does maybe 10^9 simple steps in a second, so this needs about 10 seconds, and the limit is 1 second. Our large tests use `k` near `n / 2`, so the brute force really fails there.

> **Note:** A cost like `(n - k + 1) · k` is small at both ends and largest in the middle. If you only try `k = 1` and `k = n` on big inputs, a slow solution looks fast. Always try `k = n / 2`.

### Optimal

The waste is that neighbouring spells are added again and again. A **sliding window** removes it. Keep 1 number, `total`, the sum of the current spell. When the spell moves 1 hour to the right:

- 1 new hour comes in at the right end, so we add its reading;
- 1 old hour leaves at the left end, so we subtract its reading;
- the `k - 1` hours in the middle stay, and we do not touch them.

That is 2 operations per move instead of `k`.

Let's fix the indices, 0-based, because this is where the bugs are. A spell that **ends** at index `i` covers indices `i - k + 1` to `i`. The first full spell ends at `i = k - 1`. When `i` grows by 1, the reading `r[i]` comes in and the reading `r[i - k]` leaves: `r[i - k]` is exactly 1 place left of the new spell's first index `i - k + 1`. The last spell ends at `i = n - 1`. So:

```
total = r[0] + r[1] + ... + r[k - 1]          // the first spell
count = (total >= need) ? 1 : 0
for i = k to n - 1:
    total = total + r[i] - r[i - k]           // r[i] comes in, r[i - k] leaves
    if total >= need: count = count + 1
```

The loop runs for `i = k, k + 1, ..., n - 1`, which is `n - k` moves. Together with the first spell, that is `n - k + 1` spells. The count matches the formula, so no spell is skipped and none is counted twice.

Let's walk Example 1 with `need = 60`:

- First spell, indices 0 to 2: `12 + 30 + 18 = 60`. 60 ≥ 60, so count = 1.
- `i = 3`: in comes `r[3] = 25`, out goes `r[0] = 12`. Total `60 + 25 - 12 = 73`. Heavy, count = 2.
- `i = 4`: in `5`, out `r[1] = 30`. Total `73 + 5 - 30 = 48`. Not heavy.
- `i = 5`: in `40`, out `r[2] = 18`. Total `48 + 40 - 18 = 70`. Heavy, count = 3.
- `i = 6`: in `16`, out `r[3] = 25`. Total `70 + 16 - 25 = 61`. Heavy, count = 4.

We print 4. The totals 60, 73, 48, 70, 61 are the same as by hand, which checks both the sliding rule and the indices.

**Why is it correct?** Before the loop, `total` is the sum of indices 0 to `k - 1`. Suppose that before the step for `i`, `total` is the sum of indices `i - k` to `i - 1`. Adding `r[i]` and subtracting `r[i - k]` makes it the sum of indices `i - k + 1` to `i`, the spell that ends at `i`. So at every step `total` is the right sum, and every spell is compared with `need` exactly once. Since `total ≥ T · k` is the same test as `total / k ≥ T`, each spell is counted exactly when it is heavy.

Now the tempting wrong turns.

The first is to compute the average. Many people write `avg = total / k` and compare `avg >= T`. In C++ and Java, `total / k` with 2 integers is **integer division**, which drops the fraction. Here that happens to be safe: `T` is a whole number, and for whole `T`, "the floor of `total / k` is at least `T`" is exactly the same as "`total ≥ T · k`". But it is safe by luck, not by design. Change the rule to "average **more than** `T`", and the floor breaks it: with `total = 19`, `k = 2` and `T = 9`, the true average 9.5 is more than 9, but `19 / 2 = 9` is not. Floating point is no cure either: a `double` can hold these totals exactly, but the moment the threshold is a fraction or the numbers get larger, rounding starts to decide the answer. **The lesson: compare `total >= T * k` with whole numbers.** It is exact, it is faster, and it does not depend on luck.

The second wrong turn is `>` instead of `>=`. It looks harmless, because "heavy" sounds like "more than". **But this gives the wrong answer!** On Example 1, the first spell has the average exactly 20. With `>` it is not counted, and the program prints 3. The statement says "at least", and that is `>=`.

The third wrong turn is the type. In Java, `int total` and `int need = t * k` look fine on the samples. But 3 readings of 10^9 make 3 · 10^9, and an `int` stops at 2147483647. Java does not crash: the number **wraps around** to a negative value, -1294967296. Now take `T = 700000000` and `k = 3`. The true total 3000000000 is far above `need = 2100000000`, but the wrapped total -1294967296 is below it, and the spell is not counted. Our tests have exactly this case. Use `long` for `total` and compute `need` as `t * k` with `t` already a `long`, so the product is done in 64 bits.

The fourth wrong turn is the loop bound. A common way to write the slide is "check the current spell, then move". If the loop is `for (s = 0; s < n - k; s++)`, it checks the spells starting at `0, 1, ..., n - k - 1`, only `n - k` of them. The spell starting at `n - k`, the one that ends on the last hour, is never checked. With `k = n` the loop does not run at all and prints 0, even when the only spell is heavy. Count the spells your loop checks on `k = n`: it must be exactly 1.

> **Note:** For a window of length `k` over `n` items, the first window ends at index `k - 1`, the last ends at `n - 1`, and there are `n - k + 1` windows. Say these 3 facts out loud before you write the loop.

**C++: a running total in `long long`.**

```cpp
long long need = t * k;
long long total = 0;
for (int i = 0; i < k; i++) total += r[i];
int heavy = (total >= need) ? 1 : 0;
for (int i = k; i < n; i++) {
    total += r[i] - r[i - k];
    if (total >= need) heavy++;
}
cout << heavy << "\n";
```

Here `t` is read as `long long`, so `t * k` is computed in 64 bits. If `t` were an `int`, `t * k` would be computed in 32 bits first and only then stored in the `long long`, too late.

**Java: the same with `long`.**

```java
long need = t * k;
long total = 0;
for (int i = 0; i < k; i++) total += r[i];
int heavy = (total >= need) ? 1 : 0;
for (int i = k; i < n; i++) {
    total += r[i] - r[i - k];
    if (total >= need) heavy++;
}
System.out.println(heavy);
```

Read `t` with `in.nextLong()` and keep the readings in a `long[]`. The count itself fits in an `int`, because it is at most 2 · 10^5.

## Writing The Solution

This is a blank-file problem: you write the reading, the logic and the printing yourself. Sanity checks first:

- Do you read `n`, `k` and `T` from the first line, then exactly `n` readings?
- Is `need = T · k` computed in 64 bits?
- Is the first spell the sum of indices 0 to `k - 1`, and is it compared before the loop?
- Does the loop run from `i = k` to `i = n - 1`, adding `r[i]` and subtracting `r[i - k]`?
- Is the comparison `>=`?
- Do you print 1 number with a newline, even when it is 0?

[[code-tabs]]

All 5 programs build the first spell, compare it, then slide 1 hour at a time with 1 addition and 1 subtraction. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals up to 2 · 10^14 are safe. Java reads the input with a `BufferedReader`, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the window slide.

[[visual:rain-spell-dry-run]]

The first spell totals 60 and counts. Then each step brings 1 hour in and sends 1 hour out: 73, 48, 70, 61. Only 48 falls short, and the count ends at 4.

**Time complexity:** O(n). The first spell takes `k` additions and every move takes 2 more operations, so about `n + (n - k)` steps. For `n = 2 · 10^5` that is under 4 · 10^5, against 10^10 for the brute force at `k = n / 2`.

**Space complexity:** O(n) to store the readings. The window itself is only 1 number, `total`.

Interesting observations:

- **Multiply instead of divide.** `total ≥ T · k` is exact; an average is a fraction.
- **A window moves by 1 in and 1 out.** Everything in the middle stays.
- **The brute force is slowest at `k = n / 2`,** so that is where the tests push.
- **"At least" is `>=`.** The tie case is in the samples on purpose.
- **`k = n` is the bound test.** If your loop does not check exactly 1 spell there, it is wrong.

How we tested it:

- The brute force, adding every spell, checked every small test.
- Tests where every spell is exactly at `T · k` catch `>`.
- Tests where only the last spell is heavy, and tests with `k = n`, catch a loop that stops 1 early.
- Tests with readings near 10^9 and `T · k` just under 2^31 catch an `int` total.
- Tests with `n = 2 · 10^5` and `k` about `n / 2` make the brute force do about 10^10 additions.
- Tests with `T = 0` and with `T` above every average check the 2 extreme counts, all and 0.

Common mistakes:

- Using `>` instead of `>=`.
- Keeping `total` or `T · k` in an `int`.
- Computing `t * k` with `t` as an `int`, even if the result is stored in a `long long`.
- Checking only `n - k` spells.
- Forgetting to subtract the reading that leaves, so the total keeps growing.
- Re-adding every spell from scratch.

Related problems in this chapter: `window-sums-printout` prints every window total instead of counting, `vowel-rich-window` slides a count of vowels over a string, and `calm-k-minutes-trick` uses the same window with a twist. From the prefix sums chapter, `average-target-check` asks the same average question for many ranges of different lengths.

Interview follow-ups:

- **What if `T` is a decimal like 12.5?** Read it as tenths, 125, and compare `10 · total ≥ 125 · k`. Still whole numbers, still exact.
- **What if `k` changes from query to query?** Build prefix sums once; any window total is then `pre[r] - pre[l - 1]` in O(1), so each `k` costs O(n).
- **What if you need the longest spell (any length) with average at least `T`?** Subtract `T` from every reading; then a spell is good when its total is at least 0. That is a prefix-sum and monotonic-stack question, which comes later in the course.
- **What if the readings arrive live, 1 per hour, and you must say after each hour whether the latest spell is heavy?** Keep the last `k` readings in a queue and the running total; each new hour is O(1).
- **What if readings can be negative?** Nothing changes. `k` is still positive, so multiplying by it keeps the direction of `≥`.

**Revision card:** need = `T · k` in 64 bits; first total over indices 0 to `k - 1`; slide with `total += r[i] - r[i - k]` for `i = k` to `n - 1`; count when `total >= need`; `n - k + 1` spells; O(n).

**When a rule talks about an average, multiply instead of dividing: whole numbers compare exactly, and a sliding total gives every window in 2 steps.**
