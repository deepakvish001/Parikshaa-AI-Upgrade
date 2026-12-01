## Problem

**Given the daily results `p[1..n]` of a dairy booth (losses are negative), and numbers `k`, `m` and `r`, count the stretches of `k` days in a row whose total leaves remainder exactly `r` when divided by `m`. The remainder is always between 0 and `m - 1`, also for a negative total.**

```
Input:
8 3 5 3
4 -2 -9 6 1 -7 8 2

Output:
3
```

The 6 stretches of 3 days have totals -7, -5, -2, 0, 2 and 3. With `m = 5` they leave 3, 0, 3, 0, 2 and 3. Three of them leave 3: days 1 to 3, days 3 to 5 and days 6 to 8.

## Understand The Problem

Let's not jump to code. This problem looks like a plain window sum, and the window part is plain. The trap is in a word the statement takes care to define: **remainder**.

- **The input** is `n` integers, one per day. They can be positive (a profit), negative (a loss) or 0.
- **A stretch** is a window of exactly `k` days in a row. There are `n - k + 1` of them: the first starts at day 1, the last ends at day `n`.
- **The remainder** of a total `T` is the `t` in `0..m - 1` with `T - t` a multiple of `m`. For a positive total this is the usual leftover. For a negative total it is **still between 0 and `m - 1`**: `-7` leaves 3 with `m = 5`, because `-7 = -10 + 3`.
- **The output** is 1 number: how many windows leave exactly `r`.

Here is Sample 1, with the window totals under the day where each window ends:

| day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| p | 4 | -2 | -9 | 6 | 1 | -7 | 8 | 2 |
| total of the 3 days ending here | - | - | -7 | -5 | -2 | 0 | 2 | 3 |
| remainder by 5 | - | - | 3 | 0 | 3 | 0 | 2 | 3 |

The first 2 days have no full window yet. From day 3 on, every day ends exactly 1 window.

> **Note:** In an interview, when a problem says "remainder" or "mod" and the numbers can be negative, ask which remainder is meant. Mathematics says `-7 mod 5 = 3`. C++, Java, C and JavaScript say `-7 % 5 = -2`. Python says 3. The statement here fixes the meaning, and your code must follow the statement, not the language.

Here is the difference on a few totals with `m = 5`. "Language `%`" is what C++, Java, C and JavaScript print; "remainder" is what the statement asks for:

| total | -12 | -7 | -5 | -3 | 0 | 3 | 8 | 13 |
|---|---|---|---|---|---|---|---|---|
| language `%` | -2 | -2 | 0 | -3 | 0 | 3 | 3 | 3 |
| remainder | 3 | 3 | 0 | 2 | 0 | 3 | 3 | 3 |

For totals of 0 or more the 2 rows agree. For negative totals they agree only on multiples of 5 (like `-5`, which gives 0 in both). Every other negative total is off by exactly `m`: `-2 + 5 = 3`, `-3 + 5 = 2`. That pattern is the whole fix, as we will see.

The shape of the solution, before we know it:

```
read n, k, m, r and p[1..n] -> for each window of k days: total -> remainder in 0..m-1 -> count the ones equal to r
```

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How wide is a window? **From 1 to `n`.** `k = n` gives exactly 1 window.
- Can a day be negative? **Yes,** down to `-10^9`. It can also be 0.
- How big is `m`? **From 1 to 10^9.** With `m = 1` every total leaves 0.
- What is `r`? **Between 0 and `m - 1`,** so it is always a possible remainder.

### Questions about the output

- How many numbers? **Exactly 1.**
- Can it be 0? **Yes,** when no window leaves `r`.
- How big can it be? At most `n - k + 1`, the number of windows, so at most 2 · 10^5.
- How big can a total get? `k` days of up to `10^9` each: `2 · 10^5 · 10^9 = 2 · 10^{14}` in size. **That needs 64 bits:** `long long` in C++, `long` in Java. An `int` holds only up to `2,147,483,647`, so 3 days of `10^9` already overflow it.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few cases by hand.

**Example 1:** Sample 1, `p = 4 -2 -9 6 1 -7 8 2`, `k = 3`, `m = 5`, `r = 3` → `3`.

**Why this example?** It mixes profits and losses, so the window totals are negative, zero and positive. 2 of the 3 matching windows have a negative total. A solution that gets the remainder of a negative number wrong counts only 1.

**Example 2:** `p = 3 -7 5 -1 -3`, `k = 2`, `m = 4`, `r = 0` → `3`.

**Why this example?** It asks for remainder 0, the "divisible" case. The totals -4 and -4 are negative but are multiples of 4, and they count. With `r = 0` the sign trap is harmless, because `-4 % 4` is 0 in every language. It is the easy cousin of the real trap.

**Example 3:** `p = 7 -3 17`, `k = 1`, `m = 10`, `r = 7` → `3`.

**Why this example?** With `k = 1` each day is its own window, the smallest window there is. The loss `-3` leaves 7, because `-3 = -10 + 7`. A language `%` says `-3`.

**Example 4:** `p = 1000000000 1000000000 1000000000`, `k = 3`, `m = 7`, `r = 4` → `1`.

**Why this example?** The only window has total `3 · 10^9`, past what an `int` can hold. The true total leaves 4. An `int` wraps to `3 · 10^9 - 2^32 = -1294967296`, which leaves 0, and the count becomes 0.

Let's start from day 1 and answer Example 1 by hand. First the window of days 1 to 3:

- total = `4 + (-2) + (-9) = -7`.
- remainder: the multiple of 5 just below or at -7 is -10, so `-7 = -10 + 3`, remainder 3. It matches `r = 3`. Count = 1.

Then each next window, adding all 3 days again:

- days 2 to 4: `-2 - 9 + 6 = -5` → `-5 = -5 + 0` → 0. Count stays 1.
- days 3 to 5: `-9 + 6 + 1 = -2` → `-2 = -5 + 3` → 3. Count = 2.
- days 4 to 6: `6 + 1 - 7 = 0` → 0. Count stays 2.
- days 5 to 7: `1 - 7 + 8 = 2` → 2. Count stays 2.
- days 6 to 8: `-7 + 8 + 2 = 3` → 3. Count = 3.

The answer is 3.

Observations:

- **Each window's total is a fixed-size window sum.** That is the main tool of this chapter.
- **Neighbouring windows share `k - 1` days.** Days 2 to 4 and days 3 to 5 share days 3 and 4.
- **The remainder of a negative total is not what `%` gives in most languages.** We need a formula that always lands in `0..m - 1`.
- **The totals are large.** Up to `2 · 10^{14}` in size, so the type matters before the remainder does.
- **`m = 1` is special only on paper:** every remainder is 0, so with `r = 0` every window counts.

**A wrong turn first.** In C++ the check writes itself: `if (s % m == r) count++;`. On Example 1 the first window has `s = -7`, and C++ computes `-7 % 5 = -2`. That is not 3, so the window is skipped. The same happens to days 3 to 5 (`-2 % 5 = -2`). Only the last window (`3 % 5 = 3`) counts, and the code prints 1. **But this gives the wrong answer!** The answer is 3. In C++, Java, C and JavaScript, `a % b` has the sign of `a`: it is the remainder of division rounded toward 0, so for a negative `a` it is 0 or negative. **Lesson: for a remainder that must be in `0..m - 1`, write `((s % m) + m) % m`. The first `%` lands in `-(m - 1)..m - 1`, adding `m` makes it positive, and the second `%` brings `m..2m - 1` back down.**

Let's check the fix on `-7` and `m = 5`: `-7 % 5 = -2`, then `-2 + 5 = 3`, then `3 % 5 = 3`. On `13`: `13 % 5 = 3`, then `3 + 5 = 8`, then `8 % 5 = 3`. On `-10`: `-10 % 5 = 0`, then `0 + 5 = 5`, then `5 % 5 = 0`. All 3 are right.

**A second wrong turn.** Someone stores the window total in an `int`, because the days fit in an `int`. On Example 4 the total of 3 days is `3 · 10^9`. In Java the `int` wraps silently to `-1294967296`; the fixed remainder of that is 0, not 4, and the window is missed. In C++ a signed `int` overflow is undefined behaviour, which is worse. **But this gives the wrong answer!** **Lesson: the type of a sum is decided by the sum, not by the items. `k` items of `10^9` need 64 bits as soon as `k ≥ 3`.**

**A third wrong turn.** Someone writes the first window, then a slide loop that stops 1 step early, for example `for (i = k; i < n - 1; i++)`. On Example 1 the last window, days 6 to 8, is never checked, and the code prints 2. **But this gives the wrong answer!** The windows end at indexes `k - 1, k, ..., n - 1`: that is `n - k + 1` windows. **Lesson: count the windows on a tiny case. With `n = 3` and `k = 1` there must be 3 windows, with `k = 3` exactly 1.**

### Brute force

The plain way adds every window from scratch:

```
count = 0
for start = 0 .. n - k:
    total = 0
    for j = start .. start + k - 1:
        total += p[j]
    if ((total % m) + m) % m == r: count += 1
print count
```

It is clearly correct: every window is added exactly, and the remainder is taken the way the statement defines it. It uses a 64-bit `total`.

How slow is it? There are `n - k + 1` windows of `k` days each, so `(n - k + 1) · k` additions. This is largest when `k` is about `n / 2`: for `n = 2 · 10^5` and `k = 10^5` it is about `10^5 · 10^5 = 10^{10}` additions. The C++ version takes 5 to 8 seconds on our largest tests, against a 1 second limit. It is fine as a checker for small tests.

Where is the waste? The window of days 2 to 4 re-adds days 3 and 4, which the window of days 1 to 3 had already added. Only 1 day left (day 1) and 1 day joined (day 4).

### Optimal

Keep the total of the window and slide it: 1 day in, 1 day out.

**Step 1: walk the days with an index `i` from 0 to `n - 1`.** Add `p[i]` to `s`: day `i` joins.

**Step 2: once the window is too wide, remove the day that left.** When `i ≥ k`, the window `[i - k + 1, i]` no longer contains index `i - k`, so subtract `p[i - k]`.

**Step 3: once the window is full, check it.** The first full window ends at `i = k - 1`. For every `i ≥ k - 1`, compute `rem = ((s % m) + m) % m` and add 1 to the count when `rem == r`.

```
s = 0, count = 0
for i = 0 .. n - 1:
    s += p[i]
    if i >= k: s -= p[i - k]
    if i >= k - 1:
        rem = ((s % m) + m) % m
        if rem == r: count += 1
print count
```

Let's walk Example 1 with this loop (index `i` is day `i + 1`):

| i | joins | leaves | s | rem | count |
|---|---|---|---|---|---|
| 0 | 4 | - | 4 | - | 0 |
| 1 | -2 | - | 2 | - | 0 |
| 2 | -9 | - | -7 | 3 | 1 |
| 3 | 6 | 4 | -5 | 0 | 1 |
| 4 | 1 | -2 | -2 | 3 | 2 |
| 5 | -7 | -9 | 0 | 0 | 2 |
| 6 | 8 | 6 | 2 | 2 | 2 |
| 7 | 2 | 1 | 3 | 3 | 3 |

At `i = 3` the day that joins is 6 and the day that leaves is `p[0] = 4`: `-7 + 6 - 4 = -5`. The table matches the hand run, and the answer is 3.

Example 2 is worth a run too, because it asks for remainder 0. With `p = 3 -7 5 -1 -3`, `k = 2`, `m = 4`:

- `i = 1`: `s = 3 + (-7) = -4`, remainder `((-4 % 4) + 4) % 4 = 0`. Count = 1.
- `i = 2`: 5 joins, 3 leaves: `s = -4 + 5 - 3 = -2`, remainder `((-2) + 4) % 4 = 2`. Count stays 1.
- `i = 3`: -1 joins, -7 leaves: `s = -2 - 1 + 7 = 4`, remainder 0. Count = 2.
- `i = 4`: -3 joins, 5 leaves: `s = 4 - 3 - 5 = -4`, remainder 0. Count = 3.

Subtracting a loss adds it back, as at `i = 3`: the window loses day 2 with its `-7`, so the total grows by 7. Nothing in the slide cares about signs.

And Example 4 shows the type at work. With `long long` the total grows `10^9`, `2 · 10^9`, `3 · 10^9`, and `3 · 10^9 = 7 · 428571428 + 4` leaves 4. With `int`, the first 2 steps still fit (`2 · 10^9` is just below `2,147,483,647`), but the third wraps to `3 · 10^9 - 2^32 = -1294967296`. That number happens to be `-7 · 184995328`, a multiple of 7, so the wrapped total leaves 0. One window, one wrong answer, and nothing crashed.

**One loop or two?** Many people write the first window in its own loop, then slide from `i = k`. That is the same work and just as good. The single loop above has 1 advantage: there is only 1 place that checks a window, so the first window cannot be forgotten, and the last one cannot be skipped by a wrong loop bound.

**Why does the fix formula work for every case?** In C++ and Java `s % m` is in `-(m - 1)..m - 1` and has the same remainder class as `s`. Adding `m` keeps the class and makes the value land in `1..2m - 1`. The last `% m` maps that to `0..m - 1`. With `m` up to `10^9`, the sum `(s % m) + m` stays below `2 · 10^9`, which a 64-bit value holds easily. Python does not need the fix: its `%` already returns a value with the sign of `m`, so `s % m` is in `0..m - 1` when `m > 0`.

> **Note:** For the case `r = 0` alone, `s % m == 0` is safe in every language, because a multiple of `m` gives 0 also when negative. That is why "divisible by m" problems rarely bite. The bug appears the moment `r` can be positive, which is exactly what this problem asks.

**C++.**

```cpp
long long s = 0;
int count = 0;
for (int i = 0; i < n; i++) {
    s += p[i];
    if (i >= k) s -= p[i - k];
    if (i >= k - 1) {
        long long rem = ((s % m) + m) % m;
        if (rem == r) count++;
    }
}
cout << count << '\n';
```

`p`, `s`, `m` and `r` are all `long long`, so no mixed-type arithmetic can sneak an `int` into the total.

**Java.**

```java
long s = 0;
int count = 0;
for (int i = 0; i < n; i++) {
    s += p[i];
    if (i >= k) s -= p[i - k];
    if (i >= k - 1) {
        long rem = ((s % m) + m) % m;
        if (rem == r) count++;
    }
}
System.out.println(count);
```

`p` is a `long[]`, so `s += p[i]` is a `long` addition. Java also has `Math.floorMod(s, m)`, which returns the remainder in `0..m - 1` for positive `m`. It is a fine alternative; the 2-step formula has the advantage that it works the same in C++, C and JavaScript.

**Why is it correct?** After step 2 for index `i ≥ k - 1`, `s` holds exactly `p[i - k + 1] + ... + p[i]`: each index joined once when the loop reached it and left once, `k` steps later. So `s` is the true total of the window ending at day `i + 1`, the fix formula gives its true remainder, and every one of the `n - k + 1` windows is checked exactly once.

**Another way: prefix sums.** With `pre[i] = p[1] + ... + p[i]`, the window ending at day `j` has total `pre[j] - pre[j - k]`. Taking the fixed remainder of that difference gives the same answer in O(n). The running total is simpler here, because we never need a window other than the next one. Prefix sums are the better choice when the windows come as arbitrary questions instead of a slide.

**Can we keep only the remainder instead of the total?** Yes: remainders add and subtract like the numbers themselves, so you could keep `s` already reduced, with `s = ((s + p[i] - p[i - k]) % m + m) % m` at every step. Then `s` stays in `0..m - 1`. But the expression inside still adds 2 days of up to `10^9` each to a value below `10^9`, about `3 · 10^9` in size, so it still needs 64 bits. Keeping the plain total and reducing only for the check is simpler and just as fast.

**Complexity boxes.** The brute force is O(n · k). What could be better? Sorting would destroy the order of the days, and windows are about order. A binary search needs something monotone, and window totals with losses are not. O(n) means O(1) work per day, and that is exactly what 1 addition, 1 subtraction and 1 remainder per day give. We cannot do better, because we must read all `n` days.

## Writing The Solution

Once the slide is in place, the 3 dangers are the type, the remainder and the loop bounds. Sanity checks first:

- Is the window total `s` 64-bit, and so is `p` (or at least the addition)?
- Is the remainder `((s % m) + m) % m` in C++, Java, C and JavaScript (plain `s % m` only in Python)?
- Does the subtraction start at `i = k`, removing `p[i - k]`?
- Does the check start at `i = k - 1`, so the first window counts?
- Does the loop reach `i = n - 1`, so the last window counts?
- Is the count compared with `r`, not with 0?

**About the input size.** The largest tests have 2 · 10^5 days, close to 900 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class with a `BufferedReader` and a `StringTokenizer`. The output is 1 number, so printing costs nothing.

**Test it against the brute force.** A stress loop with `n ≤ 10`, values in `-9..9`, small `m` and random `r` compares the slide with the brute force in seconds. It finds the negative remainder bug in almost every run, because random windows are often negative. It finds the missing last window too. It does not find the `int` overflow, because small values give small totals; that needs a test with values near `10^9`, which is why the hidden tests have them.

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `k`, `m`, `r` and the days, then 1 loop that adds the day that joins, subtracts the day that left, and checks each full window with the fixed remainder. The C version is the same loop with `long long`. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about 9 · 10^15 exactly; our totals stay below 2 · 10^14 in size, so plain numbers are safe, and the same fix formula is used because JavaScript's `%` also keeps the sign.

## Testing / Reflection

Let's run the code on Sample 1. We watch the window of 3 days slide, its total change by 1 day in and 1 day out, and the count grow when the remainder is 3.

[[visual:dairy-window-dry-run]]

The totals are -7, -5, -2, 0, 2, 3, the remainders 3, 0, 3, 0, 2, 3, and the count ends at 3.

**Time complexity:** O(n): each day joins once and leaves once, and each full window costs 1 remainder. For `n = 2 · 10^5` that is under 10^6 simple steps, against about `10^{10}` for the brute force.

**Space complexity:** O(n) for the array of days, which the subtraction needs. Only 2 numbers, `s` and `count`, are kept beyond that.

Interesting observations:

- **The window is the easy part; the remainder is the lesson.** Most wrong submissions here have a perfect slide and a wrong `%`.
- **`r = 0` hides the bug.** Divisibility checks give the same result with either `%`, so a solution can pass many "divisible by m" problems and still be wrong.
- **Python and the other languages disagree on `%`.** Python rounds the quotient down (toward minus infinity), the others round toward 0. That one choice decides the sign of the remainder.
- **The type depends on the window, not on the day.** 1 day fits in an `int`; 3 days may not.
- **A single loop with 2 `if`s handles the first window, the slide and the last window together.**

How we tested it:

- The brute force, adding every window from scratch, checked every small test.
- Windows with negative totals and `r > 0` (all-loss days, and small mixed values) catch `s % m == r`.
- Days near `10^9` and near `-10^9` push the totals far past `2^31 - 1` and catch an `int` total.
- Tests where the last window is the only one that matches, and the samples, catch a loop that stops early.
- `k = 1`, `k = n`, `m = 1`, the largest `m`, and all-zero days check the edges.
- 2 · 10^5 days with `k` near `10^5` catch the O(n · k) re-adding.

Common mistakes:

- Checking `s % m == r` with a negative `s` in C++, Java, C or JavaScript.
- Keeping `s` in a 32-bit `int`.
- Checking only `n - k` windows, or starting the checks at `i = k`.
- Subtracting `p[i - k + 1]` instead of `p[i - k]`, which makes the window 1 day short.
- Writing `(s + m) % m`, which fixes only totals in `-m..-1`, not a total like `-17` with `m = 5`.

Related problems in this chapter: `k-hour-rain-average` (the basic fixed window sum), `circular-group-ones-swaps` (a window whose size comes from the data, on a ring) and `min-diff-k-students` (a window over sorted data, where the slide needs no running total at all).

Interview follow-ups:

- **What if the windows can have any length, not only `k`?** Count pairs of prefix sums with the same remainder (shifted by `r`): keep a count of each remainder of `pre[j]` seen so far, and the answer is a sum of counts. That is O(n) with a hash map.
- **What if `m` is up to `10^{18}`?** Then `(s % m) + m` can pass 64 bits. Use `s % m`, and add `m` only when the result is negative.
- **What if the days come one by one, and after each day you must print the count so far?** The same slide works online: each new day ends 1 new window.
- **What if you must print the start day of every matching window?** Collect `i - k + 2` for each match; the output then has up to `n - k + 1` numbers.
- **What if `m` can be 0?** Remainder by 0 is undefined; ask the interviewer. Usually it means "the total equals `r`", which is a plain comparison.

**Revision card:** running window total `s` (64-bit): `+ p[i]`, `- p[i - k]`, check from `i = k - 1`; remainder `((s % m) + m) % m`; O(n); traps: `%` on negatives, `int` total, missing the last window, re-adding every window.

**A window sum is only half the job when the question is about remainders: decide the type from the largest total, and decide the remainder from the statement, never from the language's `%`.**
