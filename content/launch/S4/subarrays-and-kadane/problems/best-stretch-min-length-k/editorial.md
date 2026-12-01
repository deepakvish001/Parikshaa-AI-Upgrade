## Problem

**Given the daily results `p[1..n]` of a hostel mess and a number `k`, print the largest total of a stretch of at least `k` days in a row.**

```
Input:
8 3
-4 -5 -4 8 3 -4 2 -3

Output:
9
```

Days 4 and 5 make `8 + 3 = 11`, the best block of any length, but that is only 2 days and `k = 3`. The best stretch of at least 3 days is days 4 to 7: `8 + 3 - 4 + 2 = 9`. It has 4 days, more than `k`, and that is allowed.

## Understand The Problem

Let's not jump to code. This looks like the maximum subarray problem of the lesson, with 1 extra rule. But that 1 rule breaks plain Kadane, and it is easy to replace it with a different rule by accident. So let's read slowly.

- **A stretch is a block of days in a row.** Days 3, 4, 5 form a stretch. Days 3, 5 do not.
- **At least `k` days.** A stretch of `k` days is allowed, and so is a stretch of `k + 1`, `k + 2`, ..., up to all `n` days. **This is important:** "at least `k`" is not "exactly `k`". A longer stretch can win.
- **The total is the plain sum of the results in the stretch.** Losses count with their minus sign.
- **The answer can be negative.** If every stretch of `k` or more days loses, we print the smallest loss. The empty stretch is not allowed, and neither is a stretch shorter than `k`.
- **Only the total is printed,** not the days.

Let's name the 2 numbers that describe a stretch: its first day `a` and its last day `b`. It has `b - a + 1` days, so "at least `k` days" means `b - a + 1 ≥ k`, or `a ≤ b - k + 1`. For a fixed last day `b`, the start can be any day from 1 up to `b - k + 1`.

> **Note:** In an interview, say the length rule out loud with numbers: "with `k = 3`, the stretch ending on day 7 may start on day 5 at the latest". Off-by-one mistakes in this problem come from saying "`k` before `b`" without checking whether that means `b - k` or `b - k + 1`.

The shape of the solution, before we know it:

```
read n, k and p[1..n] -> build prefix sums -> 1 pass over the last day -> print 1 number
```

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- What is `k`? **From 1 to `n`.** With `k = 1` the problem is the plain maximum subarray. With `k = n` the only stretch is all the days.
- How big is a result? **From -10^9 to 10^9.** It can be 0 and it can be negative.
- Can every day lose? **Yes.** Sample 2 is like that.
- Is there always an answer? **Yes,** because `k ≤ n`, the stretch of all `n` days always qualifies.

### Questions about the output

- How many numbers? **Exactly 1.**
- Can it be negative? **Yes.** Sample 3 is negative even though day 1 alone is a gain.
- How big can it get? A stretch has at most `2 · 10^5` days of at most `10^9` each, so up to `2 · 10^14` in size. An `int` holds only up to `2,147,483,647`; 3 days of `10^9` already pass it. **The prefix sums and the answer need 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few by hand.

**Example 1:** Sample 1, `p = -4 -5 -4 8 3 -4 2 -3`, `k = 3` → `9`.

**Why this example?** The best block of any length, `8 + 3 = 11`, is too short. The best block of exactly 3 days is `8 + 3 - 4 = 7`. The real answer, 9, has 4 days. So 1 example shows 2 different wrong answers: plain Kadane prints 11 and "exactly `k`" prints 7.

**Example 2:** Sample 2, `p = -4 -1 -3 -2`, `k = 2` → `-4`.

**Why this example?** Every day loses. The best stretch of at least 2 days is `-1 - 3 = -4`. A solution that starts its answer at 0 prints 0, a total of no stretch at all.

**Example 3:** Sample 3, `p = 5 -8 2`, `k = 3` → `-1`.

**Why this example?** `k = n`, so the only stretch is the whole list. The answer is negative although day 1 alone gains 5: the rule forces us to take the loss on day 2.

**Example 4:** `p = 1 1 1 1 1 1 1`, `k = 2` → `7`.

**Why this example?** Every day gains, so the best stretch is all 7 days, far longer than `k`. "Exactly `k`" prints 2 here, which makes that misreading very visible.

Let's answer Example 1 by hand, from the first day. The stretches of at least 3 days that end on each day:

- Ending on day 3: only days 1 to 3, `-4 - 5 - 4 = -13`.
- Ending on day 4: days 2 to 4 give `-5 - 4 + 8 = -1`; days 1 to 4 give `-5`. Best `-1`.
- Ending on day 5: days 3 to 5 give `-4 + 8 + 3 = 7`; longer ones add `-5` and then `-4`. Best `7`.
- Ending on day 6: days 4 to 6 give `8 + 3 - 4 = 7`; days 3 to 6 give `3`. Best `7`.
- Ending on day 7: days 5 to 7 give `3 - 4 + 2 = 1`; days 4 to 7 give `9`; days 3 to 7 give `5`. Best `9`.
- Ending on day 8: days 6 to 8 give `-5`; days 4 to 8 give `6`. Best `6`.

The largest is `9`, days 4 to 7.

Notice what we did for each last day: we looked at every allowed start and took the best one. Prefix sums make each of those totals 1 subtraction. Let `pre[0] = 0` and `pre[i] = p[1] + ... + p[i]`. For Example 1:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| p[i] | - | -4 | -5 | -4 | 8 | 3 | -4 | 2 | -3 |
| pre[i] | 0 | -4 | -9 | -13 | -5 | -2 | -6 | -4 | -7 |

The stretch from day `a` to day `b` has total `pre[b] - pre[a - 1]`. Days 4 to 7: `pre[7] - pre[3] = -4 - (-13) = 9`.

Observations:

- **For a fixed last day `b`, the best stretch subtracts the smallest allowed `pre[a - 1]`.** `pre[b]` is fixed, so a smaller subtracted value means a bigger total.
- **The allowed `a - 1` values are `0, 1, ..., b - k`.** That is the "start by day `b - k + 1`" rule, written for `j = a - 1`.
- **When `b` grows by 1, exactly 1 new value joins the allowed list: `pre[b - k]`.** Nothing ever leaves the list, because a longer stretch is always allowed.
- **So we can keep the smallest allowed value in 1 variable,** updating it with 1 `min` per day.

**A wrong turn first.** The lesson's Kadane finds the best block in O(n). So the hand writes: "run Kadane, and if the best block is shorter than `k`, extend it". On Example 1, Kadane finds `8 + 3 = 11` (days 4 to 5). Extend it to 3 days: either day 3 (`-4`, total 7) or day 6 (`-4`, total 7). We get 7. **But this gives the wrong answer!** The answer is 9, and it uses days 4 to 7: it extends by 2 days, one of them a loss, to reach the gain of day 7. Growing the Kadane block day by day is a guess, and here the guess stops too early. **Lesson: the best block with a length rule is not "the best block without the rule, then fixed up". The rule must be inside the search, for every last day.**

Why can't Kadane simply carry the length along? Kadane keeps 1 block per day, the best one ending there, and throws the others away. With a length rule, a block that is worse today may be the only one long enough tomorrow. On Example 1 at day 5, Kadane keeps `8 + 3 = 11` (2 days) and forgets `-4 + 8 + 3 = 7` (3 days), yet only the 3-day block is allowed at day 5. One number per day is not enough information, unless the rule is built into what that number means, which is what both methods below do.

**A second wrong turn.** "At least `k`" sounds like a sliding window problem, so the hand writes the window of exactly `k` days: add `p[i]`, drop `p[i - k]`, keep the best window. On Example 1 the best window of 3 days is days 4 to 6 (or 3 to 5), with 7. **But this gives the wrong answer!** The answer is 9, a stretch of 4 days. On Example 4 the difference is huge: 2 against 7. **Lesson: read the length rule exactly. "At least `k`" lets the start move freely to the left of `b - k + 1`, and that freedom is exactly what a fixed window throws away.**

**A third wrong turn, a small one.** In the fast method below, it is easy to write the newest allowed value as `pre[b - k + 1]` instead of `pre[b - k]`. On Example 1, for `b = 5` that allows `pre[5] - pre[3] = -2 + 13 = 11`, days 4 to 5, only 2 days. It prints 11. **But this gives the wrong answer!** `pre[b] - pre[j]` covers days `j + 1` to `b`, which is `b - j` days. For at least `k` days we need `b - j ≥ k`, so `j ≤ b - k`. **Lesson: when a prefix difference has a length rule, write the length as `b - j` and solve the inequality, instead of guessing `k` or `k - 1`.**

### Brute force

The plain way tries every start and every end, with a running sum:

```
best = -infinity
for a = 1 .. n:
    run = 0
    for b = a .. n:
        run += p[b]
        if b - a + 1 >= k: best = max(best, run)
print best
```

It is clearly correct: it sees every stretch exactly once, and it lets a stretch into `best` only when it has at least `k` days. Starting `best` at minus infinity keeps all-loss inputs right. It needs 64-bit `run` and `best`.

How slow is it? There are about `n^2 / 2` pairs of start and end. For `n = 2 · 10^5` that is `2 · 10^10` steps. When `k` is large the count drops, but when `k` is small, as in many tests, it stays near `2 · 10^10`. In our tests the C++ version takes about 20 seconds on the largest input, against a 1 second limit. It is a fine checker for a few thousand days.

Where is the waste? For each last day `b`, the brute force looks again at every start, although the set of allowed starts for `b + 1` is the set for `b` plus 1 new start. Only the best start matters, and the best of a set that grows by 1 can be kept with 1 comparison.

### Optimal

Build the prefix sums, then walk the last day `i` from `k` to `n` with 2 numbers:

- `low`: the smallest `pre[j]` for `j = 0, 1, ..., i - k`.
- `best`: the best total seen so far.

```
low = pre[0]
best = -infinity
for i = k .. n:
    low = min(low, pre[i - k])
    best = max(best, pre[i] - low)
print best
```

At `i = k`, the allowed list is just `pre[0]`, so `low = pre[0] = 0` and the first candidate is days 1 to `k`. Each next `i` adds `pre[i - k]` to the list.

Let's walk Example 1 with `k = 3`:

| i (last day) | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|
| new allowed pre[i - k] | pre[0] = 0 | pre[1] = -4 | pre[2] = -9 | pre[3] = -13 | pre[4] = -5 | pre[5] = -2 |
| low | 0 | -4 | -9 | -13 | -13 | -13 |
| pre[i] | -13 | -5 | -2 | -6 | -4 | -7 |
| pre[i] - low | -13 | -1 | 7 | 7 | 9 | 6 |
| best | -13 | -1 | 7 | 7 | 9 | 9 |

The answer is 9. It appears at `i = 7` with `low = -13 = pre[3]`, so the stretch is days 4 to 7, as found by hand. Every value in the `pre[i] - low` row matches the "best ending on day `i`" of the hand run.

Example 2, `p = -4 -1 -3 -2`, `k = 2`: `pre = 0 -4 -5 -8 -10`. At `i = 2`: `low = 0`, candidate `-5`. At `i = 3`: `low = min(0, -4) = -4`, candidate `-8 - (-4) = -4`. At `i = 4`: `low = min(-4, -5) = -5`, candidate `-10 - (-5) = -5`. Best `-4`. Because `best` started at minus infinity, the first candidate `-5` was taken, and nothing forced a 0 in.

Example 3, `p = 5 -8 2`, `k = 3`: the loop runs once, `i = 3`, `low = pre[0] = 0`, and the answer is `pre[3] = -1`.

> **Note:** `low` starts at `pre[0]`, and the loop adds `pre[i - k]` before using `low`. At `i = k` the `min` adds `pre[0]` again, which is harmless. What matters is that `pre[i - k + 1]`, ..., `pre[i - 1]` are never in `low` when `pre[i]` is used: they would make stretches shorter than `k`.

**Why is it correct?** Fix a last day `i`. Every allowed stretch ending on day `i` is days `j + 1` to `i` for some `j` with `0 ≤ j ≤ i - k`, and its total is `pre[i] - pre[j]`. The largest of these is `pre[i]` minus the smallest such `pre[j]`, which is exactly `low` at that moment, because `low` holds the minimum of `pre[0..i - k]` and nothing else. The loop takes the best over all last days from `k` to `n`, and a last day before `k` cannot have `k` days behind it. So `best` is the largest total over all allowed stretches.

**Another way: a window plus the best extension.** There is a second O(n) method that uses Kadane directly. Any allowed stretch ending on day `i` is the window of exactly `k` days `i - k + 1..i`, plus possibly some days before it, ending on day `i - k`. The best "some days before" is either nothing (0) or the best block ending on day `i - k`, which Kadane computes as `ext[j] = max(p[j], ext[j - 1] + p[j])`. So:

```
best ending on day i = (pre[i] - pre[i - k]) + max(0, ext[i - k])
```

On Example 1 at `i = 7`: the window is days 5 to 7, `3 - 4 + 2 = 1`, and `ext[4]` is the best block ending on day 4, which is `8` (day 4 alone). So the total is `1 + 8 = 9`. Both methods give the same answers. We use the running minimum because it needs no extra array and its correctness is 1 line, but the second view is good to know: it shows that "at least `k`" is "exactly `k`" plus an optional Kadane tail.

Here `max(0, ...)` is right, and it is not the "start at 0" bug. The extension is optional, so adding nothing is a real choice. The window of `k` days is always there, so the total is never the empty stretch.

**C++.**

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
long long low = pre[0];
long long best = LLONG_MIN;
for (int i = k; i <= n; i++) {
    low = std::min(low, pre[i - k]);
    best = std::max(best, pre[i] - low);
}
```

`best` starts at `LLONG_MIN`, the smallest `long long`. The loop runs at least once because `k ≤ n`, so `LLONG_MIN` is always replaced by a real total and never printed. `pre[i] - low` cannot overflow: both are at most `2 · 10^14` in size.

**Java.**

```java
long[] pre = new long[n + 1];
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
long low = pre[0];
long best = Long.MIN_VALUE;
for (int i = k; i <= n; i++) {
    low = Math.min(low, pre[i - k]);
    best = Math.max(best, pre[i] - low);
}
```

`new long[n + 1]` starts filled with zeros, so `pre[0] = 0` comes for free. `Long.MIN_VALUE` plays the role of minus infinity. In Java an `int` prefix would not crash on overflow; it would wrap around and quietly give wrong differences.

**Complexity boxes.** The brute force is O(n^2). Sorting would destroy the order of the days, so it cannot help. A binary search on the answer works for the "best average of at least `k` days" variant, but for a plain sum we can do better. O(n) means O(1) per day after the prefix sums, which is what the running minimum gives. We cannot do better, because every result must be read.

## Writing The Solution

If the inequality `j ≤ i - k` is clear, the code is short. Sanity checks first:

- Is `pre` of size `n + 1`, with `pre[0] = 0`, and is it 64-bit?
- Does the loop run `i` from `k` to `n`, both included?
- Is the new allowed value `pre[i - k]`, not `pre[i - k + 1]`?
- Is `low` updated before `pre[i] - low` is used?
- Does `best` start at `LLONG_MIN` / `Long.MIN_VALUE` (or at the first candidate), never at 0?
- Does `k = n` work? The loop runs once, with `low = 0`, and prints `pre[n]`.

**About the input size.** The largest tests have 2 · 10^5 days, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number.

**Test it against the brute force.** A small stress test makes random inputs with `n` up to 10, `k` from 1 to `n` and results in `-5..5`, runs both programs, and stops at the first difference. It finds "exactly `k`" and the `pre[i - k + 1]` slip within a few tries. It finds "start at 0" as soon as it makes an input where every stretch of `k` days loses, which happens often with `k` close to `n`. It will not find the `int` prefix, because small values give small sums, which is why the hidden tests include days of `10^9`.

**What overflow looks like.** With 3 days of `10^9` and `k = 1`, the true answer is `3000000000`. A Java solution with an `int` prefix prints `2000000000`: `pre[3]` wraps to `-1294967296`, so the 3-day stretch looks like a loss, and the 2-day stretch wins instead. Nothing crashes and nothing warns.

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `k` and the results, build `pre`, then 1 loop with a `min` and a `max`. The C version is the same with `if` statements instead of `min` and `max`. JavaScript stores numbers as 64-bit floats, exact for whole numbers up to about `9 · 10^15`; our prefix sums stay below `2 · 10^14` in size, so plain numbers are safe.

## Testing / Reflection

Let's run the code on Sample 1. For each last day from 3 to 8 we watch `pre[i]`, the smallest usable prefix `low`, the best stretch ending on that day, and the best so far.

[[visual:min-length-dry-run]]

The best grows from -13 on day 3 to 7 on day 5, and to 9 on day 7. `low` reaches -13 when the stretch may start on day 4, and stays there.

**Time complexity:** O(n): 1 pass to build `pre` and 1 pass for the last day, with O(1) work per day. For `n = 2 · 10^5` that is about `4 · 10^5` simple steps, against about `2 · 10^10` for the brute force.

**Space complexity:** O(n) for `pre`. It can drop to O(k): keep only a running prefix and the last `k` prefixes in a small ring buffer, because `pre[i - k]` is the oldest value the loop ever needs.

Interesting observations:

- **A lower limit on the length turns into a delay.** The candidate start `pre[i - k]` joins the minimum `k` steps after the end reaches it. With `k = 1` there is no delay and the method is plain "best block" with prefix sums.
- **A lower limit never removes a start.** That is why a single running minimum is enough. An upper limit would remove old starts, and then a running minimum is not enough.
- **"At least `k`" = "exactly `k`" + an optional tail.** The Kadane view makes this visible.
- **The answer starts at minus infinity, not at 0.** The empty stretch is not allowed, and a short stretch is not allowed, so 0 is not a safe floor.
- **For `k = n` the answer is the total.** Any method that does not print `pre[n]` there has a bug.

How we tested it:

- The brute force, trying every start and end, checked every small test.
- Inputs where the best stretch is much longer than `k` catch "exactly `k`".
- Inputs with a strong run of `k - 1` days between losses catch `pre[i - k + 1]`; with `k = 1`, all-loss inputs catch the same slip, because it then allows the empty stretch.
- All-loss inputs, with `k = 1`, `k = 2` and `k = n`, catch starting `best` at 0.
- `k = 1` and `k = n` check both ends of the loop.
- Days of `10^9` (up to 7 · 10^4 of them, totals up to `7 · 10^13`) catch the `int` prefix.
- 2 · 10^5 days with a small `k` catch the O(n^2) brute force.

Common mistakes:

- Solving "exactly `k` days" with a sliding window.
- Using `pre[i - k + 1]`, which allows `k - 1` days.
- Starting `best` at 0, so an all-loss input prints 0.
- Starting the loop at `i = k + 1` or `i = 1`, which skips the stretch of days 1 to `k` or reads `pre` at a negative index.
- Keeping `pre` in a 32-bit `int`.
- Running plain Kadane and "fixing" the length afterwards.

Related problems in this chapter: `circular-ring-best-sum` (the best block on a ring, by the complement trick), `longest-best-stretch` (the best sum and the longest block that reaches it) and `best-stretch-one-deletion` (the best block when 1 day may be dropped).

Interview follow-ups:

- **How do you also print the days of the best stretch?** Keep the index where `low` was reached, `jLow`, and when `best` improves at `i`, store `(jLow + 1, i)`.
- **What if the stretch must have at most `m` days too?** Now old starts leave the allowed list: only `j` with `i - m ≤ j ≤ i - k` are allowed. Keep the window minimum with a monotonic deque, still O(n).
- **What if the question is the best average of at least `k` days?** Binary search on the average `x`: subtract `x` from every day, and ask "is there a stretch of at least `k` days with total ≥ 0?", which is this problem. That takes O(n log(range)).
- **What if the days form a ring?** A wrapped stretch of at least `k` days is everything minus a straight block of at most `n - k` days, so you need the smallest block with an upper length limit, which again calls for the deque.
- **What if `k` can be larger than `n`?** Then no stretch exists. Agree with the interviewer on what to print, for example a special message, and check `k > n` before the loop.

**Revision card:** `pre[0..n]`; for `i = k..n`: `low = min(low, pre[i - k])`, `best = max(best, pre[i] - low)`; start `best` at minus infinity; 64-bit; `j ≤ i - k`, not `i - k + 1`; "at least" is not "exactly".

**When a block has a minimum length, keep the best start for each end, and let each start join the race only once the end is `k` days past it.**
