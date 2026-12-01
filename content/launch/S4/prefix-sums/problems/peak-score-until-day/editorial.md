## Problem

**Given daily points `a[1..n]` (some negative) and `q` days `r`, print for each `r` the largest running total among `T[1], ..., T[r]`, where `T[i] = a[1] + ... + a[i]`.**

```
Input:
6 3
5 -3 4 -8 6 -2
2
3
6

Output:
5
6
6
```

The running totals are 5, 2, 6, -2, 4, 2. Up to day 2 the highest is 5. Up to day 3 it is 6. Up to day 6 it is still 6: Pinky's score on day 6 is only 2, but on day 3 it had reached 6.

## Understand The Problem

Let's not jump to code. A system first: it leaves fewer places for a mistake to hide.

There are **2 layers** in this problem, and it helps to name them:

- **The score:** `T[i]`, the running total at the end of day `i`. It goes up on good days and down on bad days.
- **The best score so far:** the largest of `T[1], T[2], ..., T[r]`. It can only go up or stay the same as `r` grows.

Each question asks for the second layer at day `r`. So the answer is not `T[r]` (the score on day `r`), and it is not the best single day `a[i]` either. It is the highest point of the score curve, from day 1 up to day `r`.

The details that decide the output:

- **The score before day 1 does not count.** Pinky starts at 0, but that moment is not the end of a day. If every running total up to `r` is negative, the answer is negative.
- **Day `r` itself is included.** Up to day 3 means days 1, 2 and 3.

The shape of the solution, before we know it:

```
read a -> build something once -> for each question r: read the answer in O(1) -> print
```

> **Note:** In an interview, ask "does the starting value count?" whenever a problem talks about a running total. Here the answer is no, and it changes the output for every all-negative input. Asking takes 5 seconds; guessing wrong costs the whole problem.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big are the daily points? **From -10^9 to 10^9.** They can be negative or 0.
- How many questions? **From 1 to 5 · 10^4.**
- Is `r` always a real day? **Yes,** `1 ≤ r ≤ n`. So every question covers at least day 1.

### Questions about the output

- How many lines? **Exactly `q`,** one answer per question.
- Can an answer be negative? **Yes,** when every score up to `r` is below 0.
- How big can an answer be? **Up to 2 · 10^5 · 10^9 = 2 · 10^14 in size.** That is far beyond a 32-bit `int`, which stops at about 2.1 · 10^9. Already 3 days of 10^9 points break it. So `T` and the best go into `long long` in C++ and `long` in Java.

We know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** `a = 5 -3 4 -8 6 -2`, questions `2, 3, 6` → `5 6 6`.

**Why this example?** The score goes up and down 3 times, so the best and the current score differ. On day 6 the score is 2, but the answer is 6. The best single day is `a[5] = 6`, which happens to equal the answer for `r = 6`, but for `r = 3` the best single day is 5 and the answer is 6, so it also tells the score apart from the days.

**Example 2:** `a = -4 -1 -6`, questions `1, 2, 3` → `-4 -4 -4`.

**Why this example?** Every day is a loss, so every score is negative. The best is the first score, -4. A solution that starts its maximum at 0 prints `0 0 0`.

**Example 3:** `a = 1000000000 1000000000 1000000000 -1000000000`, questions `3, 4` → `3000000000 3000000000`.

**Why this example?** After 3 days the score is 3 · 10^9, which does not fit in an `int`. Day 4 brings it down, and the best stays at the old peak.

We pick Example 1 to think with. It has gains and losses, the best grows 2 times and then stays, and its numbers are small enough to add in our heads.

Let's start from index 0 and write the running totals of Example 1:

- `T[1] = 5`.
- `T[2] = 5 + (-3) = 2`.
- `T[3] = 2 + 4 = 6`.
- `T[4] = 6 + (-8) = -2`.
- `T[5] = -2 + 6 = 4`.
- `T[6] = 4 + (-2) = 2`.

For the question `r = 6` we look at `5, 2, 6, -2, 4, 2` and take the largest, 6.

Observations:

- **Any solution reads all the days at least once,** since the last day can change the answer for `r = n`. So O(n) is the least we can hope for.
- **The answer for `r` depends only on days 1..r.** Questions do not change the days.
- **As `r` grows, the answer never falls.** Adding one more score to a set can only keep or raise its maximum.

### Brute force

The plain way walks the days for every question:

```
for each question r:
    total = 0, best = -infinity
    for d = 1 to r:
        total += a[d]
        best = max(best, total)
    print best
```

Here `best` starts at "minus infinity", a value smaller than any real score, so the first day always replaces it. That is the honest way to say "the max of a set we have not seen yet".

It is clearly correct. How much work is it? A question near the last day walks about `n` days. With `q = 5 · 10^4` such questions and `n = 2 · 10^5` days, that is about 5 · 10^4 · 2 · 10^5 = 10^10 steps. At roughly 10^9 simple steps a second, that is 10 seconds in C++, and far more in Python. The questions also repeat each other: question `r = 6` walks days 1..3, which question `r = 3` already walked. The brute force stays as our checker for small tests.

### Optimal

The brute force recomputes 2 things again and again: the running total and its maximum. Both can be computed **once**, in 1 pass over the days, and stored for every day.

**Layer 1, the prefix sum:**

```
T[0] = 0
T[i] = T[i - 1] + a[i]
```

**Layer 2, the prefix maximum of `T`:**

```
best[1] = T[1]
best[i] = max(best[i - 1], T[i])      for i >= 2
```

Why is the second line right? The largest of `T[1..i]` is either the largest of `T[1..i - 1]` or the new score `T[i]`, whichever is bigger. Nothing else is in the set. So `best[i]` comes from `best[i - 1]` with 1 comparison.

Let's fill both layers for Example 1, from day 1:

- Day 1: `T[1] = 5`; `best[1] = T[1] = 5`.
- Day 2: `T[2] = 2`; `best[2] = max(5, 2) = 5`.
- Day 3: `T[3] = 6`; `best[3] = max(5, 6) = 6`.
- Day 4: `T[4] = -2`; `best[4] = max(6, -2) = 6`.
- Day 5: `T[5] = 4`; `best[5] = max(6, 4) = 6`.
- Day 6: `T[6] = 2`; `best[6] = max(6, 2) = 6`.

So `best = 5 5 6 6 6 6`. Now each question is 1 array read: `best[2] = 5`, `best[3] = 6`, `best[6] = 6`. The same answers as the brute force.

**Why is it correct?** By induction on `i`. For `i = 1`, `best[1] = T[1]` is the largest of the one-element set `{T[1]}`. If `best[i - 1]` is the largest of `T[1..i - 1]`, then `max(best[i - 1], T[i])` is the largest of `T[1..i]`, because that set is the old set plus `T[i]`. So every `best[r]` is exactly the answer to question `r`.

Let's check the recurrence on the other 2 examples too, because each one tests a different part of it.

Example 2, `a = -4 -1 -6`:

- Day 1: `T[1] = -4`; `best[1] = T[1] = -4`.
- Day 2: `T[2] = -5`; `best[2] = max(-4, -5) = -4`.
- Day 3: `T[3] = -11`; `best[3] = max(-4, -11) = -4`.

The answers are `-4 -4 -4`. The first line, `best[1] = T[1]`, is what makes this work: the best starts at a real score, not at 0.

Example 3, `a = 10^9 10^9 10^9 -10^9`:

- `T = 10^9, 2 · 10^9, 3 · 10^9, 2 · 10^9`.
- `best = 10^9, 2 · 10^9, 3 · 10^9, 3 · 10^9`.

The answers for `r = 3` and `r = 4` are both 3000000000. Here the 64-bit type is what makes it work: `T[3]` is already larger than any `int`.

A picture helps to remember the 2 layers. Draw the scores `T[1], T[2], ...` as a mountain path that goes up and down. `best` is the height of the highest peak you have climbed so far. Walking on, you either reach a new, higher peak, and `best` rises to it, or you stay below the old peak, and `best` does not move. It never goes down, even when the path drops into a valley like day 4 of Example 1.

Now the tempting wrong turns.

**Wrong turn 1: starting the maximum at 0.** It is very natural to write `best[0] = 0` and then `best[i] = max(best[i - 1], T[i])` for every `i` from 1, because `T[0] = 0` is right there in the prefix array. **But this gives the wrong answer!** It treats the 0 before day 1 as a day. On Example 2, `best[1] = max(0, -4) = 0`, and the output is `0 0 0` instead of `-4 -4 -4`. The prefix **sum** needs `T[0] = 0` as a neutral start, because adding 0 changes nothing. The prefix **maximum** needs a neutral start too, and for `max` the neutral value is "minus infinity", not 0. **The starting value must be neutral for the operation you repeat.**

> **Note:** For a prefix sum, start at 0. For a prefix product, start at 1. For a prefix maximum, start at minus infinity (or take the first element itself). For a prefix minimum, start at plus infinity. Each start is the value that leaves the first element unchanged.

**Wrong turn 2: the best day instead of the best score.** Reading "the highest points" too fast, some people keep the prefix maximum of `a[i]`. On Example 1 with `r = 3` the best day is 5, but the best score is 6, because days 1 to 3 together give 5 - 3 + 4 = 6. And with the days `3 -10 4 4`, the best day is 4 while the best score is 3, so it can be too high as well as too low. **The maximum must run over `T`, not over `a`.**

**Wrong turn 3: an `int` total.** With `int T`, Example 3's third day gives 3 · 10^9, which wraps around to -1294967296 in 32 bits, and the best becomes 2 · 10^9 instead of 3 · 10^9. A total of up to 2 · 10^5 values of 10^9 needs 64 bits.

**Wrong turn 4: answering each question with `T[r]`.** It is the score on day `r`, not the best up to day `r`. On Example 1, `r = 6` would print 2.

Recap of what we found:

1. `T[i] = T[i - 1] + a[i]`, in 64-bit.
2. `best[1] = T[1]`, then `best[i] = max(best[i - 1], T[i])`.
3. Each question prints `best[r]`.

Let's write it in C++:

```cpp
vector<long long> T(n + 1, 0), best(n + 1, 0);
for (int i = 1; i <= n; i++) {
    T[i] = T[i - 1] + a[i];
    best[i] = (i == 1) ? T[i] : max(best[i - 1], T[i]);
}
while (q--) {
    int r;
    cin >> r;
    out += to_string(best[r]);
    out += '\n';
}
```

And the same in Java:

```java
long[] T = new long[n + 1], best = new long[n + 1];
for (int i = 1; i <= n; i++) {
    T[i] = T[i - 1] + a[i];
    best[i] = (i == 1) ? T[i] : Math.max(best[i - 1], T[i]);
}
while (q-- > 0) {
    int r = in.nextInt();
    out.append(best[r]).append('\n');
}
```

The `(i == 1) ? T[i] : ...` line is the "take the first element itself" start. Another correct way is `best[0] = LLONG_MIN` in C++ (`Long.MIN_VALUE` in Java) and the plain `max` from `i = 1`. That is safe here because we only compare with `best[0]`, we never add to it, so it cannot overflow.

## Writing The Solution

If the 2 layers are clear, the code is short. Sanity checks first:

- Are `T` and `best` 64-bit?
- Does `T` start at `T[0] = 0` and add `a[i]` for `i = 1` to `n`?
- Is `best[1] = T[1]`, never 0?
- Does `best[i]` compare with `T[i]`, not with `a[i]`?
- Does each question print `best[r]`, not `T[r]`?
- Are the answers built in 1 string and printed once, with fast input?

[[code-tabs]]

The 5 programs make the same single pass, filling `T` and `best` side by side, and then answer each question with 1 array read. The C reference keeps only the running total and the `best` array, since `T[i]` is needed just once. JavaScript uses plain numbers: every total stays below 2 · 10^14 in size, far under 2^53, so they are exact. Python's integers never overflow at all.

## Testing / Reflection

Let's run the code on Example 1. We watch `T` and `best` grow day by day, then the 3 questions read `best`.

[[visual:peak-dry-run]]

`T` becomes `5 2 6 -2 4 2`, and `best` becomes `5 5 6 6 6 6`. The questions read `best[2] = 5`, `best[3] = 6` and `best[6] = 6`.

**Time complexity:** 1 pass of O(n) to build both arrays, then O(1) per question, so O(n + q). For n = 2 · 10^5 and q = 5 · 10^4 that is about 2.5 · 10^5 steps, against 10^10 for the brute force.

**Space complexity:** O(n) for `best` (and `T`, which we could drop by keeping only the running total).

Interesting observations:

- **Prefix ideas stack.** A prefix maximum of a prefix sum is just 2 one-line recurrences in the same loop.
- **The start value is part of the recurrence.** 0 is neutral for `+`, minus infinity is neutral for `max`. Using the wrong one is the most common bug here.
- **The best never falls.** `best` is a non-decreasing array, so the answers for growing `r` never go down.
- **The best day and the best score are different things.** Days add up; one great day can be undone by a bad one, and several good days can beat the best single day.
- **64 bits come from the length times the size.** 2 · 10^5 values of 10^9 make 2 · 10^14.

How we tested it:

- The brute force, walking days 1..r per question, checked every small test.
- All-loss inputs and a deep start with a slow climb (`-5 1 1 1 1`) catch a maximum started at 0.
- Inputs like `3 -10 4 4` and Example 1 catch the prefix maximum of `a` instead of `T`.
- Totals of 3 · 10^9 and more, and more than 10^13 in the large tests, catch `int`.
- 5 · 10^4 questions near the end of 2 · 10^5 days catch the rescan per question.
- All zeros, a single day, and the smallest and largest answers check the edges.

Common mistakes:

- Starting the maximum at 0, so the score before day 1 counts.
- Taking the maximum of the daily points instead of the running totals.
- Printing `T[r]` instead of `best[r]`.
- Keeping the totals in `int`.
- Walking days 1..r again for every question.

Related problems in this chapter: `rainfall-range-totals` (the prefix sum alone), `lowest-wallet-start` (the prefix minimum of a running total, the mirror of this problem) and `stock-days-queries` (combining a running extreme with the current value to answer harder questions).

Interview follow-ups:

- **What if the question also asks on which day the best was first reached?** Keep a second array `bestDay[i]`: copy `bestDay[i - 1]`, and set it to `i` only when `T[i] > best[i - 1]` (strictly, so the earliest day stays).
- **What if each question gives `l` and `r`, and asks for the best score among days `l..r`?** A prefix maximum only answers "from day 1". A range maximum needs a sparse table (O(1) per question after O(n log n) setup) or a segment tree.
- **What if the question is the lowest score so far?** Swap `max` for `min` and the start for plus infinity, or take `T[1]` itself. Everything else is the same.
- **What if you want the biggest rise from an earlier day to a later day, `T[j] - T[i]` with `i < j`?** Walk `j` from left to right and keep the prefix minimum of `T` before `j`. The answer is the largest `T[j] - (prefix minimum)`.
- **What if the days arrive one by one, with questions in between?** Then you do not even need arrays: keep the running total and the best so far, and update both when a day arrives.

**Revision card:** `T[i] = T[i - 1] + a[i]`; `best[1] = T[1]`, `best[i] = max(best[i - 1], T[i])`; answer `best[r]`; O(n + q), 64-bit. Traps: best started at 0, max of `a` instead of `T`, `T[r]` instead of `best[r]`, `int`, rescanning.

**Prefix ideas stack: a prefix maximum of a prefix sum is 2 one-line recurrences, and each one needs the start value that is neutral for its own operation.**
