## Problem

**A bar of `n` pieces with sweetness `s[1..n]` is cut exactly `k` times into `k + 1` parts of neighbouring pieces. You get the least sweet part. Print the largest sweetness that part can have.**

```
Input:
7 2
40 25 70 15 60 30 50

Output:
75
```

Cut after 70 and after 60. The parts are `40 + 25 + 70 = 135`, `15 + 60 = 75` and `30 + 50 = 80`. The least sweet part is 75, and no pair of cuts makes every part 76 or more. So the answer is 75.

## Understand The Problem

Let's not jump to code. This is the mirror image of the "minimise the largest" problems: here we **maximise the smallest.** We choose the cuts, and we are judged by the weakest part. Let's look at the pieces of the statement.

- **The input:** `n` pieces in a fixed order, each with a sweetness `s[i] ≥ 1`, and a number `k`.
- **The cuts:** exactly `k` cuts, each between 2 neighbouring pieces. So there are `k + 1` parts, and **every part is a run of pieces next to each other.** We may not reorder the pieces or take pieces from 2 places.
- **The value of a cut:** the sum of each part; the cut is judged by the smallest of these sums.
- **The output:** the best value over all ways to cut.

The cousins choose first, so Riya always gets the minimum. That is just the story's way of saying "we care about the smallest part". It does not matter who gets the other parts.

How many ways are there to cut? With `n` pieces there are `n - 1` places between them, and we choose `k` of them, so there are `C(n - 1, k)` ways. Sample 1 has `C(6, 2) = 15`. Here are a few of them, written as the 3 part sums and their minimum:

| cut after pieces | parts | least sweet |
|---|---|---|
| 1 and 2 | 40, 25, 225 | 25 |
| 2 and 4 | 65, 85, 140 | 65 |
| 3 and 5 | 135, 75, 80 | 75 |
| 4 and 5 | 150, 60, 80 | 60 |
| 5 and 6 | 210, 30, 50 | 30 |

The best of all 15 is 75. Notice how fast the minimum drops when 1 part is made too small: putting both cuts near the end (after pieces 5 and 6) leaves a part of 30. A good cut keeps all parts close to each other, but the pieces are lumpy, so they can never be exactly equal.

> **Note:** In an interview, ask "must the parts be contiguous?" and "must I use exactly `k` cuts, or at most `k`?" If parts could be any group of pieces, this would be a much harder balancing problem. If cuts were "at most `k`", 0 cuts would always be best, since 1 part holds everything. Here the parts are contiguous and the cuts are exactly `k`.

The shape of the solution, before we know it:

```
read n, k and s[1..n] -> largest x such that the bar can be cut into k + 1 parts, each at least x -> print x
```

### Questions about the input

- How many pieces? **From 1 to 10^5.**
- How many cuts? **From 0 to `n - 1`.** With `k = n - 1` every piece is its own part. With `k = 0` the whole bar is 1 part.
- How sweet is a piece? **From 1 to 10^9.** Never 0, so every part has sweetness at least 1.
- Is the bar sorted in any way? **No.** The pieces come in the order of the bar, and the order must stay.

### Questions about the output

- Is there always an answer? **Yes.** `k ≤ n - 1`, so there is room for `k` cuts, and every part has at least 1 piece.
- How small can the answer be? **At least 1,** because every piece is at least 1.
- How big can it be? With `k = 0` it is the whole sum, up to `10^5 · 10^9 = 10^14`. **That needs 64 bits,** and so does every partial sum along the way: 3 pieces of `10^9` already pass `2,147,483,647`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples by hand first.

**Example 1:** Sample 1, `s = 40 25 70 15 60 30 50`, `k = 2` → `75`.

**Why this example?** The best cut is not obvious: the sweetest piece (70) sits in the first part, and the answer is set by the middle part, not the first or the last. It is small enough to try a few cuts by hand, and the numbers are large enough that a search has several steps.

**Example 2:** Sample 2, `s = 5 1 4`, `k = 0` → `10`.

**Why this example?** No cut at all: the answer is the whole sum. It is the top of the range, `total / (k + 1)` with `k + 1 = 1`.

**Example 3:** Sample 3, `s = 6 2 9 4`, `k = 3` → `2`.

**Why this example?** Every piece stands alone, so the answer is the smallest piece. It shows the answer can be small even when the bar is sweet.

**Example 4:** `s = 10 1 1 1 1`, `k = 1` → `4`.

**Why this example?** The sweetest piece is first. The best is `[10] [1 1 1 1]`, and the weak part is the tail. Any attempt to make the second part sweeter than 4 fails, because the tail simply does not hold more. This example decides how the check must treat the leftover tail.

Let's start from the left and try a target by hand. Can Example 1 be cut so that every part is at least 75? Walk the pieces and close a part as soon as it is sweet enough:

- 40: total 40, not yet 75.
- 25: total 65, not yet.
- 70: total 135 ≥ 75. **Close part 1.** Start again from 0.
- 15: total 15.
- 60: total 75 ≥ 75. **Close part 2.**
- 30: total 30.
- 50: total 80 ≥ 75. **Close part 3.**

3 parts, each at least 75: **yes.** Now try 76:

- 40, 65, 135: **close part 1.**
- 15, 75 (not yet 76), 105: **close part 2.**
- 50: total 50, and the bar ends. 50 is less than 76, so this tail cannot be its own part.

Only 2 good parts. The tail of 50 must join part 2, so we get 2 parts, not 3: **no.** And it is not the greedy's fault: no 2 cuts make every part 76 or more.

Observations:

- **A target makes the problem easy.** Without a target we would have to try cut positions. With a target `x`, a left-to-right walk decides at once.
- **Closing a part as early as possible is never worse.** The sooner a part reaches `x`, the more bar is left for the next parts.
- **A tail that is too small joins the last part.** It makes that part sweeter, so it never hurts.
- **Extra parts are fine.** If the walk makes more than `k + 1` parts of at least `x`, merge neighbours: a merged part is still at least `x`.
- **A smaller target is easier.** If every part can reach 75, every part can reach 74.

**A wrong turn first.** "Fair share" sounds like the average, so a natural plan is: compute the average `total / (k + 1)` and cut each time a part reaches it. On Example 1 the total is 290 and the average is 96. The walk gives 135 (cut), then 15, 75, 105 (cut), then 50, and the bar ends. Only 2 parts, so this plan has no answer at all for 3 parts. **But this gives the wrong answer!** The average is only an upper limit: the parts cannot all be above the average, but they usually cannot all reach it either. **Lesson: the average tells you where to stop searching (hi), not what the answer is. The real target must be found.**

**A second wrong turn.** In the check, after the walk, some code adds the leftover tail as 1 more part: "there are pieces left, so that is a part". On Example 4 with `x = 5`: 10 closes part 1, then `1 + 1 + 1 + 1 = 4` is left, less than 5, and this code counts it as part 2. Then 2 parts "work" for `x = 5`, and the code answers 5. **But this gives the wrong answer!** The answer is 4: with 5, the second part has sweetness 4, less than 5. **Lesson: a part counts only when it really reaches `x`. The tail is not a part; it is extra sweetness for the last part.**

### Brute force

The plain way tries every target from the smallest, and keeps the last one that works:

```
best = 0
for x = 1, 2, 3, ...:
    if the greedy walk makes at least k + 1 parts of at least x: best = x
    else: stop
print best
```

It is correct: the answers are yes for small `x` and no for large `x`, so the last yes is the answer. (Another brute force tries every set of `k` cut places, `C(n - 1, k)` of them; that is what our checker uses on tiny tests.)

How slow is it? Each check is O(n). The answer can be `10^14` (with `k = 0`), so the loop can run `10^14` times. Even with `k = 1000` and 10^5 pieces up to 10^6, the answer is about `5 · 10^7`, and `5 · 10^7 · 10^5` steps is far beyond 1 second.

Where is the waste? We ask the same yes/no question for every `x`, but the answers look like `yes, yes, ..., yes, no, no, ...`. We want the last yes, and binary search finds it in a few dozen questions.

### Optimal

We binary search on the answer, with the "last true" pattern.

**The decision question.** "Can the bar be cut into `k + 1` contiguous parts with every part at least `x`?" Call it `ok(x)`. The answer to the problem is the largest `x` with `ok(x)` true.

**Why it is monotone.** If a cut gives every part at least `x`, the very same cut gives every part at least `x - 1`. So if `ok(x)` is true, `ok(x - 1)` is true. Over the values of `x`, `ok` looks like `true, true, ..., true, false, false, ...`. This time the trues come first, so we want the **last** true, not the first.

**The check in O(n).** For a fixed `x`:

```
parts(x):
    cnt = 0, cur = 0
    for each piece v:
        cur += v
        if cur >= x: cnt += 1, cur = 0
    return cnt            # ok(x) is cnt >= k + 1
```

Why is this greedy right? 2 directions.

- **If `cnt ≥ k + 1`, a good cut exists.** The greedy made `cnt` parts of at least `x`, plus maybe a tail below `x`. Join the tail to the last part. If there are still more than `k + 1` parts, join the last 2 again and again until there are exactly `k + 1`. Joining 2 parts of at least `x` gives a part of at least `x`. So we have exactly `k` cuts and every part at least `x`.
- **If `cnt < k + 1`, no good cut exists.** Take any cut where every part is at least `x`. Its first part ends somewhere, and the greedy's first part ends at the same piece or earlier, because the greedy stops at the first moment the sum reaches `x`. Then the greedy's second part starts no later, so it also ends no later than the other cut's second part, and so on. The greedy is always level with or ahead of any good cut, so it closes at least as many parts. If the greedy closes fewer than `k + 1`, nobody can make `k + 1`.

We also stop the walk early once `cnt` reaches `k + 1`: the answer is already yes, and the rest of the bar would only join the last part.

**Choosing lo and hi.**

- `lo = 1`: every part has at least 1 piece and every piece is at least 1, so `ok(1)` is always true. The answer is never below 1.
- `hi = total / (k + 1)`, rounded down: the `k + 1` parts add up to `total`, so the smallest part is at most the average. The answer is a whole number, so it is at most the average rounded down. No `x` above `hi` can work.

Since `ok(lo)` is always true, the answer always exists and `ans` can start at 1.

**The search,** with the module's template, "last true": when `mid` works we save it and look right for something sweeter; when it fails, every larger `x` fails too, so we look left.

```
lo = 1, hi = total / (k + 1), ans = 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if parts(mid) >= k + 1: ans = mid, lo = mid + 1
    else:                   hi = mid - 1
print ans
```

**About overflow.** `total` can be `10^14`, and so can `x` and the running sum `cur`. All of them are `long long` in C++ and `long` in Java. The count `cnt` is at most `n`, but keeping it 64-bit costs nothing. `lo + hi` stays below `2 · 10^14`, far from the 64-bit limit, and `mid = lo + (hi - lo) / 2` keeps the habit.

What does an overflow look like here? Take 3 pieces of `10^9` each. After the third piece the running sum is `3 · 10^9`. In a 32-bit `int` that is `3000000000 - 2^32 = -1294967296`, a negative number, which is never `>= x`. The walk then keeps adding and may close the part much later, or never, so the check says no when the true answer is yes, and the search ends too low. Nothing crashes; the answer is simply wrong.

**C++.**

```cpp
long long parts(long long x) {
    long long cnt = 0, cur = 0;
    for (long long v : s) {
        cur += v;
        if (cur >= x) {
            cnt++;
            cur = 0;
            if (cnt == need) return cnt;
        }
    }
    return cnt;
}

long long lo = 1, hi = total / need, ans = 1;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (parts(mid) >= need) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

**Java.**

```java
static long parts(long x) {
    long cnt = 0, cur = 0;
    for (long v : s) {
        cur += v;
        if (cur >= x) {
            cnt++;
            cur = 0;
            if (cnt == need) return cnt;
        }
    }
    return cnt;
}

long lo = 1, hi = total / need, ans = 1;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (parts(mid) >= need) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

Here `need = k + 1`, and `total` is the sum of all pieces, read into a 64-bit variable.

Let's run the search on Example 1: `total = 290`, `need = 3`, so `lo = 1`, `hi = 96`.

| lo | hi | mid | parts(mid) | ok? | next |
|---|---|---|---|---|---|
| 1 | 96 | 48 | 3 | yes | ans = 48, lo = 49 |
| 49 | 96 | 72 | 3 | yes | ans = 72, lo = 73 |
| 73 | 96 | 84 | 2 | no | hi = 83 |
| 73 | 83 | 78 | 2 | no | hi = 77 |
| 73 | 77 | 75 | 3 | yes | ans = 75, lo = 76 |
| 76 | 77 | 76 | 2 | no | hi = 75 |

Now `lo = 76 > hi = 75` and `ans = 75`, the same as the hand walk. With `mid = 48` the walk closes `40 + 25 = 65`, then `70`, then `15 + 60 = 75` and stops early at 3 parts.

And Example 4, `10 1 1 1 1` with `k = 1`: `total = 14`, `hi = 7`. `mid = 4`: 10 closes part 1, `1 + 1 + 1 + 1 = 4` closes part 2, yes. `mid = 6`: 10 closes part 1, the tail is 4, only 1 part, no. `mid = 5`: the same, no. The answer is 4.

**Complexity boxes.** The brute force is O(answer · n). Could sorting help? No: the pieces must stay in order. A DP over "first `i` pieces in `j` parts" is O(n² · k), even worse. O(log) means binary search, and the monotone question is right there. So the cost is **log(range) × check**: the range has at most `10^14` values, so about `log2(10^14) ≈ 47` checks, each O(n).

> **Note:** "Minimise the maximum" uses the first true (`ans = mid; hi = mid - 1`), and "maximise the minimum" uses the last true (`ans = mid; lo = mid + 1`). Before writing the loop, say aloud which side of the range holds the trues. Copying the other template here makes the search march left and print 1. A half-open form exists for "last true" too, with `mid = lo + (hi - lo + 1) / 2`, but the closed form with `ans` needs no such rounding trick.

## Writing The Solution

If the greedy and the table are clear, the code is short. Sanity checks first:

- Is the check "close a part when `cur >= x`", with `>=`, not `>`?
- Is `cur` reset to 0 after each closed part?
- Is the tail left out of the count?
- Is the condition `parts(mid) >= k + 1`, with `k + 1`, not `k`?
- Is the update on a yes `lo = mid + 1` (we want the last true)?
- Is `hi = total / (k + 1)`, and are `total`, `cur`, `lo`, `hi`, `mid` all 64-bit?

**A note on `>=` versus `>`.** If the check closes a part only when `cur > x`, then on Example 1 with `x = 75` the middle part `15 + 60 = 75` is not closed, the walk goes on to `105`, and only 2 parts are made. The search would answer 74. "At least `x`" in the question means `>=` in the code.

**Test it against the brute force.** For small bars, every set of cut places can be tried with `C(n - 1, k)` combinations. A stress loop over random bars of up to 15 pieces finds the tail-counting bug and the `>` bug in a few tries. It does not find the `int` overflow, because small tests have small sums; that needs pieces near `10^9` on purpose.

[[code-tabs]]

C++, Java and C read the pieces into 64-bit arrays and keep the total in 64 bits. Python's integers never overflow, and the early stop at `k + 1` parts keeps each check short when `x` is small. In JavaScript the total stays below `10^14`, under `2^53`, so plain numbers are exact.

## Testing / Reflection

Let's run the code on Sample 1. We watch `lo`, `hi`, the target `mid`, the number of parts `c` the greedy makes, and the best answer so far.

[[visual:chikki-share-dry-run]]

The search tries 48, 72, 84, 78, 75 and 76. The targets 48, 72 and 75 give 3 parts; 84, 78 and 76 give only 2. The last yes is 75.

**Time complexity:** each check is 1 pass over the `n` pieces, O(n), and the binary search makes about `log2(total / (k + 1)) ≤ 47` checks. So the time complexity is O(n · log(total / (k + 1))), about `4.7 · 10^6` simple steps for `n = 10^5`.

**Space complexity:** O(n) for the pieces, read again on every check.

Interesting observations:

- **Maximise the minimum is the mirror of minimise the maximum.** The check flips from "how many pieces do I need?" to "how many parts can I make?", and the template flips from first true to last true.
- **Greedy is right because it stays ahead.** Closing a part as early as possible never puts the next part behind any other valid cut.
- **The tail is not a part.** It is folded into the last part, and that is always safe.
- **More parts than needed is still a yes.** Neighbours can be merged without breaking "at least `x`".
- **hi is the average, but the answer is often well below it.** In Sample 1 the average is 96 and the answer is 75.
- **The number of checks depends on the range, not on `n`.** For Sample 1 the range is 96 values and the search needs 6 checks; for a range of `10^14` values it needs about 47. Each check is the same simple pass over the bar.

How we tested it:

- The brute force (every set of `k` cut places) checks all small tests.
- Bars with a sweet first piece and a weak tail catch counting the tail as a part.
- Every sample catches the minimise template, which prints 1.
- Pieces near `10^9` with few cuts make part sums of about `10^13` and catch an `int` running sum.
- `k = 0` checks the top of the range, `k = n - 1` checks the bottom (the smallest piece).
- 10^5 pieces with `k = 0` make the answer about `5 · 10^10`, which catches the loop over every target.

Common mistakes:

- Counting the leftover tail as a part.
- Using `>` instead of `>=` when closing a part.
- Comparing the count with `k` instead of `k + 1`.
- Using the first-true template on a maximise problem.
- Keeping the running sum or the total in 32 bits.
- Setting `hi = max(s)` instead of `total / (k + 1)`: with few cuts the answer can be far above the largest piece.

Related problems in this chapter: `stall-spacing-for-cows` (maximise the smallest distance, the same last-true pattern with a greedy check), `chapter-split-for-k-readers` (the mirror: minimise the largest block) and `new-poles-shortest-gap` (minimise the longest gap with a count per gap).

Interview follow-ups:

- **What if Riya must also say where to cut?** Run the greedy once more with `x = ans`, record where each part closes, stop after `k` cuts, and let the rest of the bar be the last part.
- **What if the cuts are "at most `k`"?** Then 0 cuts is best, and the answer is the total. Ask whether the cousins must all get a part.
- **What if the bar is a ring (the last piece touches the first)?** Try each of the `n` starting points, or use a smarter 2-pointer trick; the plain greedy needs a fixed start.
- **What if some pieces are bitter (negative sweetness)?** Then "close the part as soon as it reaches `x`" is no longer safe, because a later bitter piece can pull a part below `x` after it is closed. The check needs prefix sums and a different argument.
- **What if there are many questions, each with its own `k`, on the same bar?** Each question is its own binary search, O(n log) per question. With prefix sums and a binary search for each cut, a check can be done in O(k log n) instead of O(n), which is faster when `k` is small.
- **What if each cousin must get at least `m` pieces as well?** Add the condition to the greedy: close a part only when it has at least `m` pieces and sweetness at least `x`. The argument "the greedy stays ahead" still works, because both conditions only get easier with more pieces.
- **What if we want to maximise the sweetest part instead?** Then the answer is easy: put `k` cuts around the best single stretch. Only the minimum makes this a search problem.

**Revision card:** decision "can every one of the `k + 1` parts reach `x`?"; monotone because a yes for `x` is a yes for `x - 1`; greedy check closes a part at `>= x` and counts parts `>= k + 1`; lo = 1, hi = `total / (k + 1)`; last true, `ans = mid; lo = mid + 1`; 64-bit; O(n log(total / (k + 1))).

**When you must make the weakest part as strong as possible, fix a strength, let a greedy walk count how many parts can reach it, and binary search the last strength that still gives enough parts.**
