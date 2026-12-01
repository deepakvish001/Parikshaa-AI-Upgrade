## Problem

**`n` daily run totals `r[i]` and a target `T` are given. Print the length of the longest stretch of consecutive days whose average is at least `T` (an average exactly `T` counts), or `0` if there is none.**

```text
Input          Output
6 4            2
3 1 6 2 1 5
```

The stretch `6 2` has an average of exactly 4. Every stretch of three or more days is below 4 on average, so the answer is 2.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem with a hidden topic. "Longest stretch with an average at least `T`" sounds like a sliding window, but a window only works when a bad stretch can never turn good by growing. Here it can. The trick is to turn the average into a **sum** with **prefix sums**, and then the question becomes "the widest pair of positions where the later prefix sum is not lower", which a **monotonic stack** answers in one pass.

Let's break the statement into its **key parts**:

- A stretch is a block of **consecutive** days `i .. j`.
- Its average is `(r[i] + ... + r[j]) / (j - i + 1)`, and it must be **at least** `T`. Equal counts.
- We want the **longest** such stretch, and only its length.
- If no day reaches `T` alone, no stretch can, and the answer is 0.
- Up to `100000` days, runs and targets up to `10^5`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int longestStretch(const vector<long long>& r, long long target);  // longest length, or 0
```

### Questions about the input

- Can a day have 0 runs? **Yes.** Rain days, maybe.
- Can the target be bigger than every day? **Yes.** Then the answer is 0.
- Are the days sorted? **No.** That is what makes it interesting.

### Questions about the output

- One number? **Yes**, the length.
- Do we need the start? **No.**
- Can the answer be `n`? **Yes**, when the whole season's average reaches the target.

### Questions about the speed

- How many stretches are there? About `n^2 / 2 = 5 · 10^9`. **Too many.**
- Can a two-pointer window do it? Only if "good" were monotone in the window; we will see it is not.
- So we need about O(n): prefix sums plus a stack.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
T = 4, r = 3 1 6 2 1 5   ->  2
```

**Why this example?** It is the first sample. The good stretches are short: `6`, `6 2` and `5`. It is a good first trace for the stack, and it shows an average **exactly** equal to the target being accepted.

```text
T = 5, r = 8 1 1 9 9   ->  5
```

**Why this example?** It is the second sample, and it breaks the sliding window. The first three days, `8 1 1`, have an average below 5. A window that gives up on them moves its start past them. But the whole season, with the two 9s at the end, has an average of 5.6. The longest good stretch starts on day 0, after a bad beginning.

```text
T = 3, r = 0 0 0 0 15   ->  5
```

**Why this example?** Four bad days and one great day. Every prefix of the season is bad, yet the whole season is exactly good (15 runs in 5 days). Only an argument about the **total** of the whole stretch sees this.

### Which tool, and why

Two S5 tools fit together. **Prefix sums** turn "average of a stretch at least `T`" into "difference of two prefix sums at least 0", after we subtract `T` from every day. The question then is "the widest pair `i < j` with `P[i] ≤ P[j]`". That is a "how far" question about pairs, which in S5 means a **monotonic stack**: keep only the starting points that could ever be the best (the ones lower than everything before them), and match them from the right. Each position is pushed once and popped once, so it is O(n).

### Brute force

Try every start and walk right:

```text
best = 0
for i in 0 .. n - 1:
    s = 0
    for j in i .. n - 1:
        s += r[j] - T
        if s >= 0: best = max(best, j - i + 1)
```

It is correct: `s` is the sum of `r - T` over `i .. j`, and the stretch is good exactly when `s ≥ 0`. It is our `brute.py`. It does about `5 · 10^9` steps for `n = 100000`; our C++ version needs over 2 seconds, and our anti tests catch it.

### Optimal

**Step 1: subtract the target.** Let `b[i] = r[i] - T`. Then

```text
average(i .. j) >= T   <=>   r[i] + ... + r[j] >= T * (j - i + 1)   <=>   b[i] + ... + b[j] >= 0
```

No division, no fractions. A stretch is good exactly when its sum of `b` is not negative.

**Step 2: prefix sums.** Let `P[0] = 0` and `P[k] = b[0] + ... + b[k - 1]`. The sum of `b` over days `i .. j - 1` is `P[j] - P[i]`. So the stretch of days `i .. j - 1`, of length `j - i`, is good exactly when

```text
P[i] <= P[j]
```

We want the largest `j - i` over pairs `i < j` with `P[i] ≤ P[j]`. This is sometimes called the **widest ramp** in an array.

**Step 3: only low starts matter.** Suppose `i < i'` and `P[i] ≤ P[i']`. Then `i'` can never be the best start: any `j` that works with `i'` (`P[i'] ≤ P[j]`) also works with `i` (`P[i] ≤ P[i'] ≤ P[j]`), and `i` gives a longer stretch. So the only useful starts are the positions whose prefix sum is **lower than every earlier one**. Walking left to right, they form a strictly falling sequence. Push them on a stack.

**Step 4: match from the right.** Now walk `j` from `n` down to 1. While the top of the stack, `i`, has `P[i] ≤ P[j]`, the pair `(i, j)` is good: record `j - i`, and **pop** `i`. Why may we pop it? Any later `j` in this walk is smaller, so it would give `i` a shorter stretch than the one we just recorded. So `i` is finished. After popping, the next start on the stack is further left and **higher**, and it may also fit `P[j]`, so we keep popping while we can.

```text
P[0] = 0; P[k] = P[k - 1] + r[k - 1] - T
stack = []
for i in 0 .. n:
    if stack empty or P[i] < P[top]: push i
best = 0
for j in n down to 1:
    while stack not empty and P[top] <= P[j]:
        best = max(best, j - top); pop
```

**Step 5: why nothing is missed.** Let `(i*, j*)` be a widest good pair. By Step 3 we may assume `i*` is on the stack (the lowest start at or before `i*` is on the stack and is at least as good). When the walk reaches `j*`, has `i*` been popped already? Only by some `j > j*` with `P[i*] ≤ P[j]`, but then `(i*, j)` would be wider than the widest pair, which is impossible. So `i*` is still there. Every start above it on the stack is to its right and lower than it, so also `≤ P[j*]`, and they are popped first; then `i*` is popped with `j* - i*`. So the best length is always recorded.

### Hand run of the first sample

`T = 4`, `r = 3 1 6 2 1 5`, so `b = -1 -3 2 -2 -3 1`.

```text
P = 0, -1, -4, -2, -4, -7, -6      (P[0] .. P[6])

push: i = 0 (0), i = 1 (-1), i = 2 (-4), i = 5 (-7)      stack = 0 1 2 5
      (i = 3 has -2, not below -4; i = 4 has -4, not below -4; i = 6 has -6, not below -7)

j = 6 (P = -6): top 5 (P = -7 <= -6): length 1, best 1, pop
                top 2 (P = -4 <= -6? no)
j = 5 (P = -7): top 2: -4 <= -7? no
j = 4 (P = -4): top 2 (P = -4 <= -4): length 2, best 2, pop
                top 1: -1 <= -4? no
j = 3 (P = -2): top 1: -1 <= -2? no
j = 2, j = 1: no
answer 2
```

The pair `(2, 4)` is the stretch of days 2 and 3: `6 2`, average 4.

### Hand run of the second sample

`T = 5`, `r = 8 1 1 9 9`, so `b = 3 -4 -4 4 4`.

```text
P = 0, 3, -1, -5, -1, 3

push: i = 0 (0), i = 2 (-1), i = 3 (-5)       stack = 0 2 3
j = 5 (P = 3): top 3 (-5 <= 3): length 2, pop
               top 2 (-1 <= 3): length 3, pop
               top 0 (0 <= 3):  length 5, pop    best 5
answer 5
```

The very first `j` pops everything, and the widest pair `(0, 5)` is the whole season.

### Hand run of a great last day

`T = 3`, `r = 0 0 0 0 15`, so `b = -3 -3 -3 -3 12`.

```text
P = 0, -3, -6, -9, -12, 0

push: 0 (0), 1 (-3), 2 (-6), 3 (-9), 4 (-12)     stack = 0 1 2 3 4
j = 5 (P = 0): pops 4 (length 1), 3 (2), 2 (3), 1 (4), 0 (5)    best 5
answer 5
```

Every prefix of the season is a new low, so all of them are on the stack, and the single end `j = 5` pops them all. The last pop is the widest: the whole season, 15 runs in 5 days, an average of exactly 3.

### Wrong turns

**Wrong turn 1: the shrinking window.** "Grow the window to the right; while its sum of `b` is negative, move the left end forward." This is the right method when all `b` are non-negative or when "good" is monotone, but here a window that is bad now can become good later. On `8 1 1 9 9` with `T = 5` the window drops the first three days and finds only `9 9`: length 2 instead of 5.

**Wrong turn 2: strict compare.** Using `P[i] < P[j]` asks for an average strictly above `T`. The statement accepts equality: `6 2` with `T = 4` is good. The strict version misses it.

**Wrong turn 3: `int` prefix sums.** With `100000` days of `10^5` runs and `T` near `10^5` or near 0, the sums of `b` reach about `10^10`. In Java an `int` wraps round, and the comparisons `P[i] ≤ P[j]` give wrong answers.

**Wrong turn 4: averages with floating point.** Dividing to get averages works on small numbers but invites rounding trouble, and it is much slower to reason about. Subtracting `T` keeps everything in exact integers.

**Wrong turn 5: off by one.** The pair `(i, j)` stands for days `i .. j - 1`, length `j - i`. Using `j - i + 1` makes every answer one too long.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `P` of size `n + 1`, with `P[0] = 0`? Yes.
- Are starts pushed only when strictly lower than the top? Yes, so the stack strictly falls.
- Does `j` walk from `n` down to 1? Yes.
- Is the pop test `P[top] <= P[j]`, with `<=`? Yes.
- Is the length `j - top`? Yes.
- 64-bit prefix sums? Yes.

A few notes on the languages:

- **C++**: `vector<long long>` for `P`, `vector<int>` as the stack.
- **Java**: `long[]` for `P`, an `int[]` stack with a `top` index.
- **Python**: lists; integers never overflow.
- **C**: `long long` arrays.
- **JavaScript**: prefix sums stay within about `10^10`, far below `2^53`, so plain numbers are exact.

[[code-tabs]]

The code is two short loops: one builds the stack of useful starts, the other matches them from the right.

## Testing / Reflection

Let's watch the code on the first sample: the starts that are lower than everything before them going on the stack, and the ends from the right matching them.

[[visual:run-rate-dry-run]]

### What is the time complexity?

Building `P` is O(n). Every index is pushed at most once and popped at most once, and every `j` does one failed test at most. So the **time complexity** is O(n): a few hundred thousand steps against `5 · 10^9` for the brute force.

### What is the space complexity?

O(n) for `P` and the stack. The stack can hold every position when the prefix sums only fall (every day below the target), and then the answer is 0: no end is ever as high as a start before it.

### Why the window idea fails, in one picture

Draw `P` as a line over the positions `0 .. n`. A good stretch is a pair of points where the later one is not lower. In the second sample the line goes `0, 3, -1, -5, -1, 3`: up, then deep down, then back up to 3. The widest good pair joins the very first point (0) with the last (3). A window that moves its start whenever its sum is negative is really asking "is the current point below the start point?", and in the dip it says yes and moves on, never coming back to position 0. The stack never moves a start "on"; it keeps every start that is a new low, and lets each end look back as far as it can.

### Reading the code once more

The push loop uses `<` (strictly lower). With `<=` the stack would also keep equal values; that is still correct, because an equal later start is never better, but it does extra work. With `>` or `>=` the stack would rise instead of fall and the method breaks.

The matching loop pops **while** the condition holds, not just once. After popping a start `i`, the next start on the stack is further left and higher, and it may fit the same `j` with an even longer stretch. In the second sample, `j = 5` pops three starts in a row.

### Why the slow idea is really slow

The brute force adds `n (n + 1) / 2`, about `5 · 10^9`, values for `n = 100000`. Even a tight C++ loop needs about 2.3 seconds on our random anti test. The stack method builds `P` (`10^5` additions), pushes at most `10^5 + 1` starts and pops each once.

### A second way: binary search on the lows

The stack of new lows is sorted: its prefix sums fall from bottom to top. So for any end `j`, the leftmost good start is the first stack entry (from the bottom) whose prefix sum is at most `P[j]`, and that can be found by **binary search**. Walking `j` from left to right and binary-searching each time gives `O(n log n)`. It is a little slower, but it has one advantage: it works when the days arrive one at a time, because it never needs to see the future. Our right-to-left matching is faster because it uses the future: it knows that a start popped by a later `j` can never be useful to an earlier one.

### Prefix sums in each language

Every language here needs the prefix array to be 64-bit, and each needs it in its own way.

- **C++**: `vector<long long> p(n + 1, 0)`; the expression `p[i] + r[i] - target` stays in `long long` because `p[i]` is.
- **Java**: `long[] p`; read `r[i]` and `target` as `long` too, or cast before subtracting.
- **Python**: no limit, but `p` is still a list of `n + 1` numbers.
- **C**: `long long *p`, `%lld` when reading `T`.
- **JavaScript**: a `Float64Array` holds integers up to `2^53` exactly, and our sums stay far below that.

A sneaky version of the overflow is computing `r[i] - target` in `int` and only then adding to a 64-bit sum. That is safe here (the difference fits in `int`), but the same habit with products is not, so it is worth noticing.

### Interesting observations

- The answer is `n` exactly when `P[n] ≥ P[0] = 0`, that is, when the whole season's average reaches `T`. That is a quick first check.
- The stack of new lows depends only on the left part of `P`, and the matching only looks back. So the method is really two scans of the season, one forward and one backward, and nothing is stored apart from `P` and the stack.
- Raising the target can only shorten the answer or keep it: every `b` drops by the same amount, and a stretch that is good for the higher target is also good for the lower one.
- If every day reaches `T` on its own, every `b` is non-negative, `P` never falls, and the answer is `n`.
- The method finds the widest pair `i < j` with `P[i] ≤ P[j]` in any array, not only prefix sums. The same code answers "the longest time between a low reading and a later reading at least as high", for any series.
- For the **shortest** stretch with sum at least `K` (a different question), the right tool is a monotonic **deque** over prefix sums: that is the `shortest-profit-streak` problem in the deque chapter.

### Why the starts must be new lows

It is tempting to push **every** position on the stack and match from the right as before. That breaks the method. Take `P = 0, 3, 1`. With every position pushed, the stack is `0 1 2` from bottom to top. For `j = 2`, the top is 2 itself (length 0, popped), then the top is 1, and `3 ≤ 1` is false, so the loop stops. It never reaches position 0, although `0 ≤ 1` would give a stretch of length 2.

Keeping only new lows fixes this. Then the stack holds `0` alone (3 and 1 are not below 0), and `j = 2` matches it at once: length 2. The reason is the order inside the stack: new lows are pushed from left to right with **falling** values, so every entry below the top has a **higher** prefix sum than the top. If the top does not fit `P[j]`, nothing below it can fit either, and stopping is safe. With every position pushed, the stack has no order, and stopping early can skip a good start.

### Quick checks on any answer

- The answer is between 0 and `n`.
- If some single day reaches `T`, the answer is at least 1.
- Recompute the average of one stretch of the printed length (the brute force can find it) to make sure it really reaches `T`.
- If you add the same number `d` to every day **and** to `T`, the answer does not change, because every `b` stays the same.
- Reversing the season does not change the answer: a stretch keeps its days and its average when read backwards.

### The same question with a fixed length

A close cousin asks: "is there a stretch of **exactly** `L` days with average at least `T`?" That one needs no stack: slide a window of `L` days, keep its sum, and check `sum ≥ T · L` at each step, in O(n).

So why not binary search on the length `L`, using that check? Because good lengths are **not monotone**. Take `T = 2` and `r = 3 0 3`. The whole season has an average of exactly 2: length 3 is good. Each single 3 is good: length 1 is good. But both stretches of 2 days, `3 0` and `0 3`, have an average of 1.5: length 2 is bad. A binary search assumes "if `L` is good, every shorter length is good", and that is false here, so it could jump to a wrong answer. The widest-ramp stack makes no such assumption: it checks every useful pair of positions directly.

### How our anti tests are built

- **Random days around a target**, `n = 100000`: against the `O(n^2)` brute force.
- **A long bad patch, then a very good patch**: the best stretch starts early, against the shrinking window.
- **A valley and a climb**: prefix sums of about `2.5 · 10^9` and more, against `int` prefix sums.
- **Many stretches with average exactly `T`**: against the strict compare.

### How to test your own code

Compare with the brute force on thousands of random seasons of length 1 to 30 with runs from 0 to 9 and targets from 1 to 6. Small numbers make exact averages and long good stretches common. Then run one season of `100000` days for speed, and one where the prefix sums pass `2^31`.

### Common mistakes

Most of these come from treating the problem as a sliding window.

- A shrinking window.
- `<` instead of `<=` in the matching test.
- `int` prefix sums.
- Length `j - i + 1` instead of `j - i`.
- Pushing every index on the stack, which makes it no longer falling.
- Popping only once per `j`.
- Checking every stretch: right, but too slow.
- A binary search on the length, as if good lengths were monotone.

### Edge cases our tests check

One day exactly at the target and one below (the smallest seasons), two days averaging exactly the target, the biggest numbers, no runs at all, one great day at the end saving the whole season, great days at both ends, every day exactly at the target, zigzags, one good day in the middle, every day just below, long bad patches followed by good ones, and prefix sums past `2^31`.

### Where this shows up for real

"The longest period with an average at least a threshold" is everywhere: the longest run of days a shop met its daily sales target on average, the longest stretch of a patient's readings within a healthy average, the longest period a bus route met its punctuality target. In each case subtracting the threshold turns the average into a sum, and the widest-ramp stack answers it in one pass.

For Coach Mishra, the stack is easy to explain to the sponsor: "We wrote down the running total of runs above or below target. A season stretch is good when the running total at its end is not lower than at its start. We kept only the starting points that were new lows, and for every end, from the last Sunday backwards, we matched the farthest low that it beats."

### Interview follow-ups

- "Also print where the stretch starts, the leftmost on ties." Record the start with the length, and on equal lengths keep the smaller start.
- "The average must be at least `T` and the stretch at most `L` days long." The widest-ramp trick no longer works directly; a deque over prefix sums with a window of `L` helps.
- "Count the good stretches." That is counting pairs `i < j` with `P[i] ≤ P[j]`: merge sort counting from the S5 divide-and-conquer chapter, in `O(n log n)`.
- "The club wants the longest stretch with average at most `T` (a bad patch)." Use `T - r[i]` instead of `r[i] - T`; the same code finds it.
- "Answer for many targets `T`." Each target needs its own `P`, so O(n) per target; for very many targets, sort them and look for structure.
- "Days arrive one at a time; after each, print the longest good stretch ending today." For each new `j`, you need the leftmost `i` with `P[i] ≤ P[j]`: binary search on the stack of prefix lows, which stays valid as days arrive.

**Reflection: an average becomes a sum when you subtract the target, and a sum over a stretch is a difference of prefix sums. The longest good stretch is then the widest pair of positions with a later prefix sum not lower, and a falling stack of prefix lows, matched from the right, finds it in O(n).**
