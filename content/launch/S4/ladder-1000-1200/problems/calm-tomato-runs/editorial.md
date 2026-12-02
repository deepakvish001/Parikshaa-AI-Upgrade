## Problem

**Given daily rates `a[1..n]` and a number `k`, a night `j → j + 1` is a crash when `2 · a[j + 1] ≤ a[j]`. Count the runs of `k + 1` days in a row with no crash on any of their `k` nights. There are `t` test cases.**

```
Input:
2
6 2
20 12 5 8 9 3
2 1
4 2

Output:
1
0
```

In the first case the crashes are the nights `12 → 5` and `9 → 3`. The 4 runs of 3 days are `20 12 5`, `12 5 8`, `5 8 9` and `8 9 3`, and only `5 8 9` has no crash, so we print 1. In the second case `4 → 2` falls to exactly half, which is a crash, so the only run is not calm: 0.

## Understand The Problem

This is a ladder problem: a story about tomato rates, with no hint of a method. Let's turn it into exact rules and count the objects carefully, because this problem is made of off-by-one traps.

There are 2 kinds of objects here, and mixing them up is the main danger:

- **Days:** `1, 2, ..., n`. There are `n` of them.
- **Nights:** the night after day `j` sits between day `j` and day `j + 1`. There are `n - 1` nights: after days `1, 2, ..., n - 1`.

A **run** is `k + 1` days in a row, days `i, i + 1, ..., i + k`. Inside it there are exactly `k` nights: the nights after days `i, i + 1, ..., i + k - 1`. Its last day `i + k` must exist, so `i + k ≤ n`, that is `i ≤ n - k`. So there are **`n - k` runs**, starting on days `1` to `n - k`.

A night `j` is a **crash** when the next rate is half or lower: `2 · a[j + 1] ≤ a[j]`. Equivalently, the night is fine exactly when `a[j] < 2 · a[j + 1]`.

The details that decide the output:

- **"Half or lower" includes exactly half.** `4 → 2` is a crash; `5 → 3` is not, because `2 · 3 = 6 > 5`.
- **A rise is never a crash,** however big. `1 → 1000000` is calm.
- **A run has `k + 1` days but only `k` nights.** With `k = 1` a run is 2 days, so we are just counting calm nights.
- **Each test case is separate.**

The shape of the solution, before we know it:

```
read a, k -> mark every night as crash or calm -> for every run of k nights: no crash? -> print the count
```

### Questions about the input

- How many days in total? **The sum of `n` is at most 3 · 10^5,** and 1 test case can have all of them.
- How big is `k`? **From 1 to `n - 1`,** so there is always at least 1 run.
- How big is a rate? **From 1 to 10^9.** Then `2 · a[j + 1]` is at most `2 · 10^9`. That still fits in a 32-bit `int` (the limit is about 2.147 · 10^9), but only just; using 64-bit values for the rates removes the question.

### Questions about the output

- How big is the count? **At most `n - k`,** under 3 · 10^5.
- Can it be 0? **Yes,** when every run holds a crash.
- 1 line per test case.

> **Note:** When a problem talks about "`k + 1` days" and "the nights between them", write down the 2 counts for a tiny case before coding: `n` days, `n - 1` nights, `n - k` runs, `k` nights per run. Then check them with `k = 1` (`n - 1` runs, 1 night each) and `k = n - 1` (1 run, all nights). Most wrong answers in this problem come from these 4 numbers.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `k = 2`, rates `20 12 5 8 9 3` → `1`; and `k = 1`, rates `4 2` → `0`.

**Why this example?** The first case has 2 crashes, 1 near each end, and exactly 1 calm run in the middle. The second case is a fall to exactly half, and it also checks that the 2 test cases are counted separately.

**Example 2:** `k = 1`, rates `1000000000 600000000 300000000 200000000 200000001` → `3`.

**Why this example?** With `k = 1` a run is a single night. The night `600000000 → 300000000` is exactly half, a crash. The rates are large, so `2 · a[j + 1]` is above 10^9; it still fits in an `int`, but the example reminds us to think about it.

**Example 3:** `k = 3`, rates `5 6 7 8 9 10 11` → `4`.

**Why this example?** No crash at all, so every one of the `n - k = 4` runs is calm. A solution that only counts runs when a crash "closes" them finds nothing here.

Let's start from index 0 on the first case of Example 1. Mark each night: is it a crash (`2 · a[j + 1] ≤ a[j]`)?

```
night:   20->12  12->5  5->8  8->9  9->3
2*next:    24     10     16    18    6
crash:     no     yes    no    no    yes
mark:      0      1      0     0     1
```

Now each run of 3 days is a block of 2 neighbouring nights:

- Days 1 to 3: nights `0 1` → 1 crash. Not calm.
- Days 2 to 4: nights `1 0` → 1 crash. Not calm.
- Days 3 to 5: nights `0 0` → 0 crashes. Calm.
- Days 4 to 6: nights `0 1` → 1 crash. Not calm.

The answer is 1. Look at what happened: **we never looked at the rates again after the first line.** A run is calm exactly when its block of `k` marks is all 0. So the problem is really about a new array of `n - 1` marks, and about **blocks of `k` neighbouring marks**.

That is the clue. "`k + 1` days in a row" with "no bad night inside" is a **fixed-length block sliding along a row**: the **fixed-size sliding window** from the chapter "Sliding window of fixed size k: one in, one out". The extra step, and the reason this is an L2 ladder problem, is to see that the window must slide over the **nights** (pairs of neighbouring days), not over the days.

Observations:

- **Whether a run is calm depends only on its `k` nights.**
- **The nights form their own array of `n - 1` marks.**
- **A calm run is a block of `k` marks with sum 0.**
- **2 neighbouring runs share `k - 1` nights,** so recounting is wasted work.
- **There are `n - k` blocks of `k` marks** in an array of `n - 1` marks, the same as the number of runs. Good: the 2 counts agree.

### Brute force

The plain way checks every run night by night.

```
ans = 0
for i = 0 to n - k - 1:            // first day of the run, 0-based
    calm = true
    for j = i to i + k - 1:        // the k nights of the run
        if a[j] >= 2 * a[j + 1]: calm = false, stop
    if calm: ans = ans + 1
print ans
```

It is correct: it checks exactly the `k` nights of every run. The early `stop` makes it look fast on random rates, where crashes are common and most runs fail on their first night or 2. But think about the worst input: **no night ever crashes.** Then every run checks all `k` nights, and the work is `(n - k) · k`. Like every "every window from scratch" count, it is largest near `k = n / 2`: with `n = 3 · 10^5` and `k = 1.5 · 10^5` it is `1.5 · 10^5 · 1.5 · 10^5 = 2.25 · 10^10` checks. On our tests the C++ version of it ran about 8 seconds, against a limit of 1 second. Rates like `5 6 7 8 9` repeated in any order, all between 5 and 9, never crash (`9 < 2 · 5`), so such tests are easy to build, and they are in our anti group. Our `brute.py` is this idea, used on small tests.

> **Note:** An early `break` does not change the worst case. For a "check every window" brute force, find the input where every window passes, because then no window breaks early. Here that is "no crash anywhere".

### Optimal

Keep `cnt`, the number of crashes among the last `k` nights. Walk the nights `j = 0, 1, ..., n - 2` (0-based; night `j` is between day `j` and day `j + 1`):

1. **Night `j` comes in:** if `a[j] >= 2 · a[j + 1]`, add 1 to `cnt`.
2. **Night `j - k` leaves** (only when `j ≥ k`): if it was a crash, subtract 1.
3. **When `j ≥ k - 1`,** the window holds exactly the nights `j - k + 1 .. j`, which belong to the run of days `j - k + 1 .. j + 1`. If `cnt == 0`, that run is calm: add 1 to the answer.

We do not even need to store the marks: a mark is recomputed from 2 neighbouring rates in O(1), once when its night comes in and once when it leaves.

Let's walk the first case of Example 1, `20 12 5 8 9 3`, `k = 2`:

- `j = 0` (night `20 → 12`): not a crash, `cnt = 0`. The window is not full yet (`j < k - 1 = 1`).
- `j = 1` (night `12 → 5`): crash, `cnt = 1`. The window holds nights 0 and 1, days 1 to 3. `cnt = 1`, not calm.
- `j = 2` (night `5 → 8`): not a crash. Night 0 leaves, it was not a crash. `cnt = 1`. Days 2 to 4: not calm.
- `j = 3` (night `8 → 9`): not a crash. Night 1 leaves, it was a crash: `cnt = 0`. Days 3 to 5: calm, `ans = 1`.
- `j = 4` (night `9 → 3`): crash, `cnt = 1`. Night 2 leaves, not a crash. Days 4 to 6: not calm.

We print 1. Then the second case, `4 2` with `k = 1`: `j = 0`, night `4 → 2`, `2 · 2 = 4 ≤ 4`, a crash, `cnt = 1`. The window (1 night) is full at once, and it is not calm. We print 0. A fresh `cnt = 0` and `ans = 0` for this case matters: the first case ended with `cnt = 1` and `ans = 1`.

Example 3, `5 6 7 8 9 10 11` with `k = 3`: no night crashes, so `cnt` stays 0, and every full window counts. The window is full for `j = 2, 3, 4, 5`: 4 runs, and we print 4.

**Why is it correct?** After processing night `j`, each night between `j - k + 1` and `j` has been added once, and each night before `j - k + 1` has been added once and removed once (exactly `k` steps after it came in). So `cnt` is the number of crashes in nights `j - k + 1 .. j`, which are exactly the nights of the run of days `j - k + 1 .. j + 1`. As `j` goes from `k - 1` to `n - 2`, the first day of that run goes from 0 to `n - k - 1`, so every one of the `n - k` runs is checked exactly once.

There is also a second O(n) way, with **streaks**. Count calm nights in a row; a streak of `L` calm nights contains `L - k + 1` calm runs when `L ≥ k` (the runs can start at any of its first `L - k + 1` nights). Add that each time a streak ends. It is a nice formula, but it has its own trap, as we will see. The window version needs no special handling at the end, which is why we use it.

Let's check the streak formula by hand, because it is a good second opinion on the window. In the first case of Example 1 the marks are `0 1 0 0 1`. The streaks of calm nights are: night 0 alone (length 1), then nights 2 and 3 (length 2). With `k = 2`, the first streak gives nothing (`1 < 2`), and the second gives `2 - 2 + 1 = 1` run: days 3 to 5. Total 1, the same as the window. In Example 3 all 6 nights are calm: 1 streak of length 6, which gives `6 - 3 + 1 = 4` runs. Total 4, again the same. Why `L - k + 1`? A streak of `L` calm nights is itself a calm stretch of `L + 1` days, and a run of `k + 1` days fits inside it in `(L + 1) - (k + 1) + 1 = L - k + 1` positions, the same counting as "windows of size `k` in an array of length `L`". 2 different methods that agree on every sample are a strong sign that both are understood. But notice where each streak was counted: the second streak of Example 1 ended at the crash on night 4, and the only streak of Example 3 ended at the end of the array. That second kind of ending is the one that is easy to forget.

Now the tempting wrong turns.

The first is the window length. The statement says "`k` days in a row" somewhere in your head, and you slide a window of `k - 1` nights, or you think "`k` days, so `k` items" and slide over days with length `k`. Either way the window is 1 night too short. On Example 1 the version with `k - 1 = 1` night per run counts the calm nights: `20 → 12`, `5 → 8` and `8 → 9`, and prints 3. **But this gives the wrong answer!** A run of `k + 1 = 3` days has 2 nights, and only 1 run has both of them calm. The lesson: write the 4 counts from the Note before coding. Days `n`, nights `n - 1`, runs `n - k`, nights per run `k`. This is the "off-by-one in a window" item of this stage's 10 common mistakes, with a twist: the window lives on the pairs, not on the elements.

The second wrong turn is the crash test. "Half or lower" includes exactly half, so a crash is `2 · a[j + 1] ≤ a[j]`, that is `a[j] >= 2 · a[j + 1]`. Write `a[j] > 2 · a[j + 1]` and a fall from 600000000 to 300000000 looks calm. On Example 2 that makes all 4 nights calm, and the program prints 4 instead of 3. On the second case of Example 1 it prints 1 instead of 0. The fix is to translate the words directly: "the new rate is at most half of the old one" is `a[j + 1] ≤ a[j] / 2`, and to stay in integers, multiply instead of divide: `2 · a[j + 1] ≤ a[j]`.

> **Note:** Turn a fraction condition like "at most half" into a product with no division: `x ≤ y / 2` becomes `2 · x ≤ y`. Integer division rounds down, so `a[j] / 2 >= a[j + 1]` happens to be right here, but the product form is easier to check, and it is exact for every condition of this kind. Just make sure the product fits in your type.

The third wrong turn is in the streak version. You count calm nights in a row, and every time a crash ends a streak of `L ≥ k` nights you add `L - k + 1`. It is right on Example 1. But on Example 3 there is no crash at all, so no streak ever ends, and the program prints 0 instead of 4. The last streak, the one that reaches the final night, needs to be added after the loop. This is a classic bug in every "count runs" loop: **the last group has no one to close it.** The window version avoids it, because it counts each run at the moment its last night comes in.

And finally, the type question. With rates up to 10^9, `2 · a[j + 1]` is up to `2 · 10^9`, which is below `2^31 - 1 = 2147483647`. So an `int` happens to survive here. But if the rule were "a third or lower" (`3 · a[j + 1]`), the same code would overflow. Storing the rates as `long long` / `long` costs nothing and removes the question; it is the habit this stage builds against mistake 1 of its 10 common mistakes, overflow.

**C++: a fixed window of `k` nights.**

```cpp
int cnt = 0;
long long ans = 0;
for (int j = 0; j < n - 1; j++) {
    if (a[j] >= 2 * a[j + 1]) cnt++;
    if (j >= k && a[j - k] >= 2 * a[j - k + 1]) cnt--;
    if (j >= k - 1 && cnt == 0) ans++;
}
cout << ans << "\n";
```

The night that leaves is `j - k`, between days `j - k` and `j - k + 1`. After night `j` comes in, the window must be the `k` nights `j - k + 1 .. j`, so night `j - k` is the one just before it. The loop stops at `j = n - 2`, the last night; `a[j + 1]` is then `a[n - 1]`, still inside the array.

**Java: the same.**

```java
int cnt = 0;
long ans = 0;
for (int j = 0; j < n - 1; j++) {
    if (a[j] >= 2 * a[j + 1]) cnt++;
    if (j >= k && a[j - k] >= 2 * a[j - k + 1]) cnt--;
    if (j >= k - 1 && cnt == 0) ans++;
}
out.append(ans).append('\n');
```

The rates are in a `long[]`, so `2 * a[j + 1]` is a 64-bit product. With `t` up to 10^4 test cases, collect the answers in a `StringBuilder` and print once.

## Writing The Solution

If the window over the nights is clear, the code is short. Sanity checks first:

- Is the crash test `a[j] >= 2 · a[j + 1]`, so exactly half is a crash?
- Does the window hold `k` nights (a run of `k + 1` days), not `k - 1`?
- Is the leaving night `j - k`, removed only when `j ≥ k`?
- Is the last night `j = n - 2` included, so the run that ends on day `n` is checked?
- Are `cnt` and `ans` reset for every test case?

[[code-tabs]]

All 5 programs walk the `n - 1` nights once per test case, keep the number of crashes among the last `k` nights, and count the full windows with no crash. They store the rates in 64-bit values (JavaScript numbers are exact far beyond `2 · 10^9`), and Python, Java and JavaScript print all answers at once at the end.

## Testing / Reflection

Let's run the code on Example 1 and watch the crash count slide over the nights.

[[visual:tomato-dry-run]]

The crash at night 2 enters the window first; the windows for days 1 to 3 and 2 to 4 both hold it. When it leaves, the window for days 3 to 5 is calm, and the count becomes 1. Then the crash at night 5 enters. The second test case is 1 night, a crash, so it prints 0.

**Time complexity:** O(n) per test case, O(sum of n) in total. Each night is looked at twice: when it comes in and when it leaves. For `n = 3 · 10^5` that is about 6 · 10^5 steps, against 2.25 · 10^10 for the brute force when no night crashes.

**Space complexity:** O(n) for the rates. The window needs only `cnt` and `ans`; the marks are recomputed, not stored.

Interesting observations:

- **A condition on neighbours lives on the pairs.** `n` elements have `n - 1` pairs, and the window slides over the pairs.
- **A window of `k` pairs covers `k + 1` elements**, and there are `n - k` of them. Count all 4 numbers before coding.
- **"No bad pair in the window" is "the window sum of the marks is 0"**, a plain fixed-window count.
- **A streak formula is fine, but the last streak must be closed by hand.** The window version needs no closing step.
- **"At most half" is `2 · x ≤ y`:** a product instead of a division, and exactly half included.

How we tested it:

- The brute force, checking every run night by night, checked every small test.
- Tests where no night crashes (rates 5 to 9, or rates in the upper half of a range) make the recheck version do about 2.25 · 10^10 checks, about 8 seconds in C++ against a 1 second limit.
- "Half" tests place falls to exactly half; they catch `>` instead of `>=`.
- Tests whose only crash is near the start (so the last streak is long), and the all-rising sample, catch the streak version that never closes its last streak.
- Small cases with `k = 1`, `k = n - 1`, a crash on the first or the last night, and several test cases in 1 input check the window bounds and the per-case reset.
- Many short test cases in 1 input check that nothing carries over.

Common mistakes (the tool is from the S4 chapter "Sliding window of fixed size k: one in, one out"):

- A window of `k - 1` nights (runs of `k` days): off-by-one in a window, from this stage's list of 10 common mistakes.
- `a[j] > 2 · a[j + 1]`, which misses a fall to exactly half.
- A streak count that forgets the last streak.
- Rechecking every run from scratch: O(n · k) when nothing crashes.
- Not resetting `cnt` and `ans` between test cases.
- Writing the test as `a[j + 1] < a[j] / 2` with integer division, which rounds down and gets odd rates wrong: for `5 → 2`, `5 / 2 = 2`, and `2 < 2` is false, but `2 · 2 = 4 ≤ 5` is a crash.

Related problems in this chapter: `march-past-house-pattern` (a fixed window of `k` elements with a count of wrong letters), `staircase-gift-sets` (a window whose length changes and restarts at a drop) and `three-tents-close` (2 pointers on a sorted line).

Interview follow-ups:

- **What if we want the longest calm stretch, of any length?** That is the longest streak of calm nights plus 1 day, a single pass with a counter (and do not forget the last streak).
- **What if there are many questions, each with its own `k`?** Build prefix sums of the crash marks once. A run starting on day `i` is calm when the crash sum over nights `i .. i + k - 1` is 0, an O(1) check, so each `k` costs O(n). Or, with streaks: a streak of `L` nights gives `L - k + 1` runs for every `k ≤ L`, so you can precompute the answer for every `k` at once.
- **What if a run may hold at most `c` crashes?** Count windows with `cnt ≤ c` instead of `cnt == 0`; the sliding update is the same.
- **What if the rule compares day `j` with day `j + 2` (a 2-day crash)?** Then the marks live on pairs `(j, j + 2)`, there are `n - 2` of them, and a run of `k + 1` days holds `k - 1` such pairs. Recount the 4 numbers.

**Revision card:** marks on the `n - 1` nights (`a[j] >= 2 · a[j + 1]` is a crash); slide a window of `k` nights: night `j` in, night `j - k` out; count windows with 0 crashes, `n - k` windows in all; reset per test case; O(n).

**When the rule is about neighbours, slide over the pairs, not the elements: `k` pairs make `k + 1` elements, and counting those 4 numbers before you code is what keeps the window the right length.**
