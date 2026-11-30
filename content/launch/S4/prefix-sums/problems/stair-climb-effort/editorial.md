## Problem

**Given the heights `h[1..n]` of the steps on a path, answer `q` questions: the effort of walking from step `l` to step `r`, where moving between neighbouring steps `i` and `i + 1` costs `|h[i + 1] - h[i]|`, the same in both directions.**

```
Input:
6 3
10 40 25 25 60 30
1 6
2 5
5 3

Output:
110
50
35
```

Between neighbouring steps the costs are `|40 - 10| = 30`, `|25 - 40| = 15`, `|25 - 25| = 0`, `|60 - 25| = 35` and `|30 - 60| = 30`. Steps 1 to 6 cross all 5 gaps: `30 + 15 + 0 + 35 + 30 = 110`. Steps 2 to 5 cross the middle 3: `15 + 0 + 35 = 50`. Steps 5 to 3 walk back over 2 gaps: `0 + 35 = 35`.

## Understand The Problem

Let's not jump to code. The trap in this problem is counting, so let's count carefully.

There are `n` **steps**, but what costs effort is the move from one step to the next. Let's call each such move a **gap**. Gap `i` lies between step `i` and step `i + 1`, and it costs:

```
gap[i] = |h[i + 1] - h[i]|      for i = 1, 2, ..., n - 1
```

So `n` steps have **`n - 1` gaps**. This is the old fence-post fact: 6 posts, 5 pieces of fence between them.

Now a walk from step `l` to step `r` with `l ≤ r`. It crosses gap `l` (from step `l` to `l + 1`), then gap `l + 1`, and so on, until gap `r - 1` (from step `r - 1` to step `r`). So it crosses **the gaps `l` to `r - 1`**, which is `r - l` gaps. If `l = r`, it crosses none, and the effort is 0.

Check it on the example: steps 2 to 5 cross gaps 2, 3 and 4. That is `5 - 2 = 3` gaps, and indeed `15 + 0 + 35 = 50`. Not gaps 2 to 5: gap 5 lies after step 5, and Aaji stops at step 5.

The other details:

- **The cost is the absolute difference.** Going down 30 cm costs 30, the same as going up 30 cm. A negative cost never appears.
- **`l` can be larger than `r`.** Then she walks back along the path, over the same gaps. The effort is the same as from `r` to `l`, so we can swap them.
- **Many questions on 1 path.** The heights do not change between questions. That is the sign that some work can be done once and reused.

The shape of the solution, before we know it:

```
read h -> gap costs -> something built once -> for each question (l, r): put l <= r, answer fast -> print
```

> **Note:** When a problem talks about moving between neighbours, ask "am I summing over the items or over the gaps between them?". There is 1 fewer gap than items, and almost every off-by-one error in such problems comes from mixing up the 2.

### Questions about the input

- How many steps? **From 1 to 3 · 10^4.** With 1 step there are no gaps at all.
- How many questions? **From 1 to 3 · 10^4.**
- How high is a step? **From 0 to 10^9.** So 1 gap can cost up to 10^9.
- Can `l = r`? **Yes.** The answer is then 0.
- Can `l > r`? **Yes.** We swap them.
- Can the heights go up and down? **Yes,** in any pattern, including level stretches where a gap costs 0.

### Questions about the output

- How big can an answer get? **Up to `(n - 1) · 10^9`, about 3 · 10^13.** That is far beyond a 32-bit `int`, which stops at 2,147,483,647. Just 3 gaps of 10^9 already pass it. **We need `long long` in C++ and `long` in Java** for the sums.
- Can an answer be negative? **No.** Every gap costs 0 or more.
- How many lines? **Exactly `q`,** 1 per question, in the input order.

Short questions, but they decide the code: the gap list, the `r - 1`, the swap and the 64-bit type.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** heights `10 40 25 25 60 30`, questions `1 6`, `2 5`, `5 3` → `110`, `50`, `35`.

**Why this example?** The path goes up, down, level, up and down, so every kind of gap appears. The 3 questions cover the whole path, a middle piece, and a walk back down (`5 3`).

**Example 2:** heights `5 9 2`, questions `2 2`, `1 3` → `0`, `11`.

**Why this example?** `2 2` checks that standing still costs 0. `1 3` climbs 4 and then goes down 7, so the effort is 11. A solution that forgets the absolute value gets `(9 - 5) + (2 - 9) = -3`.

**Example 3:** heights `0 1000000000 0 1000000000`, questions `1 4`, `4 2` → `3000000000`, `2000000000`.

**Why this example?** Every gap costs 10^9, the most possible. 3 gaps already make 3 · 10^9, which does not fit in an `int`. It also has a walk back down.

Let's start from index 0 on Example 1. First the gaps, then each question:

- Gap 1: `|40 - 10| = 30`. Gap 2: `|25 - 40| = 15`. Gap 3: `|25 - 25| = 0`. Gap 4: `|60 - 25| = 35`. Gap 5: `|30 - 60| = 30`.
- Question `1 6`: gaps 1 to 5: `30 + 15 + 0 + 35 + 30 = 110`.
- Question `2 5`: gaps 2 to 4: `15 + 0 + 35 = 50`.
- Question `5 3`: swap to `3 5`, gaps 3 to 4: `0 + 35 = 35`.

Observations:

- **Each answer is a sum over a block of neighbouring gaps:** the gaps `l` to `r - 1`. That is a range sum, just over the gap list instead of the heights.
- **The gap list is fixed.** It depends only on the heights, so it can be built once for all questions.
- **The direction does not matter.** `|a - b| = |b - a|`, so every gap costs the same both ways.
- **Without the absolute value, the sum would collapse.** `(h[2] - h[1]) + (h[3] - h[2]) + ... + (h[r] - h[r - 1])` cancels to `h[r] - h[l]`. So the absolute value is what makes this a real sum over all the gaps.

### Brute force

The plain way walks the path for every question.

```
for each question (l, r):
    if l > r: swap l and r
    effort = 0
    for i = l to r - 1:
        effort = effort + |h[i + 1] - h[i]|
    print effort
```

This is clearly correct: it adds exactly the gaps that Aaji crosses.

How slow is it? A question can cross up to `n - 1` gaps, and there are `q` questions. So the worst case is about `n · q = 3 · 10^4 · 3 · 10^4 = 9 · 10^8` additions. That is far too slow in Python and Java, and risky even in C++ within 1 second. It is a fine checker for small tests, and it is our `brute.py`.

What does it waste? Questions `1 6` and `2 5` both add gaps 2, 3 and 4. Every question adds its gaps again, even when the same gaps were added a moment ago.

### Optimal

Build prefix sums **over the gaps**, once:

```
pre[0] = 0
pre[i] = pre[i - 1] + gap[i]      for i = 1, ..., n - 1
```

`pre[i]` is the total cost of gaps 1 to `i`, which is the effort from step 1 to step `i + 1`. The array has `n` boxes, `pre[0]` to `pre[n - 1]`, because there are `n - 1` gaps.

The range sum rule says: the gaps `a` to `b` cost `pre[b] - pre[a - 1]`. Our walk crosses the gaps `a = l` to `b = r - 1`. So:

```
effort(l, r) = pre[r - 1] - pre[l - 1]      (after swapping so that l <= r)
```

Check the 3 special cases before trusting it:

- `l = r`: `pre[l - 1] - pre[l - 1] = 0`. Correct, she does not move.
- `l = 1, r = n`: `pre[n - 1] - pre[0]`, all `n - 1` gaps. Correct, and `pre[n - 1]` is the last box, so nothing is out of range.
- `l = 1`: `pre[r - 1] - pre[0] = pre[r - 1]`, the effort from step 1 to step `r`. Correct.

Let's walk Example 1. The gaps are `30 15 0 35 30`, so:

```
i:      0   1   2   3   4    5
pre[i]: 0  30  45  45  80  110
```

- Question `1 6`: `pre[5] - pre[0] = 110 - 0 = 110`.
- Question `2 5`: `pre[4] - pre[1] = 80 - 30 = 50`. Gaps 2, 3, 4: `15 + 0 + 35`. Correct.
- Question `5 3`: swap to `l = 3, r = 5`. `pre[4] - pre[2] = 80 - 45 = 35`. Gaps 3 and 4: `0 + 35`. Correct.

There is a second, equally good way to see the same array. Let `cost[i]` be the effort from step 1 to step `i`. Then `cost[1] = 0`, and `cost[i] = pre[i - 1]`. The effort from step `l` to step `r` is `cost[r] - cost[l]`: go from step 1 to step `r`, and take away the part from step 1 to step `l`. That is the same as `pre[r - 1] - pre[l - 1]`, just with the index shifted by 1. Pick whichever indexing you find clearer, and then check it with `l = r` and with `r = n`. Do not mix them: `cost[r] - cost[l]` and `pre[r - 1] - pre[l - 1]` are right, but `pre[r] - pre[l - 1]` is a mixture, and it is wrong.

**Why is it correct?** By building, `pre[i]` is the sum of gaps 1 to `i`. For `l ≤ r`, `pre[r - 1]` is the sum of gaps 1 to `r - 1`, and `pre[l - 1]` the sum of gaps 1 to `l - 1`. Their difference is the sum of gaps `l` to `r - 1`, which are exactly the gaps crossed between step `l` and step `r`. Swapping when `l > r` does not change the answer, because the same gaps are crossed and each costs the same both ways.

Now the tempting wrong turns.

The first is the most common one. You have just learned "range sum = `pre[r] - pre[l - 1]`", so you write exactly that. On Example 1, question `2 5` gives `pre[5] - pre[1] = 110 - 30 = 80`. **But this gives the wrong answer!** 80 is gaps 2 to 5, and gap 5 lies after step 5, where Aaji has already stopped. The formula `pre[r] - pre[l - 1]` is for "items `l` to `r`". Our items are gaps, and the gaps of the walk are `l` to `r - 1`. It also breaks `l = r`: question `2 2` would give `pre[2] - pre[1] = 15` instead of 0. And with `r = n` it reads `pre[n]`, a box that has no gap behind it. The lesson: before you use a range formula, write down which items the range covers, as a list of indices, and then plug those in.

> **Note:** A good habit for range formulas: test them on `l = r`. For a sum over items, the answer is 1 item. For a sum over gaps, it is 0. If your formula disagrees, the indices are off by 1.

The second wrong turn drops the absolute value: `gap[i] = h[i + 1] - h[i]`. Small tests where the path only goes up still pass. But on Example 2, question `1 3` gives `(9 - 5) + (2 - 9) = -3`. In fact the whole sum telescopes to `h[r] - h[l]`, so the code is just measuring the height difference between 2 steps. That is how far up Aaji ends, not how hard the walk was.

The third wrong turn forgets the swap. When `l > r`, `pre[r - 1] - pre[l - 1]` is the right size with the wrong sign, so question `5 3` prints `-35`. Always bring a pair into the order your formula expects before you use it.

The fourth wrong turn is the type. Each gap fits in an `int`, since it is at most 10^9. But a sum of 3 gaps of 10^9 is 3 · 10^9, more than 2,147,483,647. In Java the `int` silently wraps around, and Example 3 prints a negative number for question `1 4`. In C++ it is worse: overflow of a signed `int` is undefined behaviour.

> **Note:** "Each value fits in an int" does not mean "their sum fits". Estimate the largest prefix sum: here `(n - 1) · 10^9`, about 3 · 10^13. Anything above about 2 · 10^9 needs `long long` or `long`.

**C++: prefix sums over the gaps in `long long`.**

```cpp
vector<long long> pre(n, 0);
for (int i = 1; i < n; i++) {
    long long gap = llabs(h[i + 1] - h[i]);
    pre[i] = pre[i - 1] + gap;
}
// for each question:
if (l > r) swap(l, r);
long long effort = pre[r - 1] - pre[l - 1];
```

The heights `h` are stored 1-based in a `vector<long long>` of size `n + 1`, so `h[i + 1] - h[i]` is computed in 64 bits, and `llabs` is the absolute value for `long long`.

**Java: the same with `long`.**

```java
long[] pre = new long[n];
for (int i = 1; i < n; i++) {
    long gap = Math.abs(h[i + 1] - h[i]);
    pre[i] = pre[i - 1] + gap;
}
// for each question:
if (l > r) { int t = l; l = r; r = t; }
long effort = pre[r - 1] - pre[l - 1];
```

Collect the answers in a `StringBuilder` and print once at the end. Printing 3 · 10^4 lines one by one with `System.out.println` is much slower.

## Writing The Solution

If the example and the formula are clear, this part is short. Sanity checks first:

- Is the prefix built over the gaps `|h[i + 1] - h[i]|`, not over the heights?
- Does `pre` have `n` boxes, with `pre[0] = 0`, and run up to `pre[n - 1]`?
- Is `l > r` swapped before the formula?
- Is the answer `pre[r - 1] - pre[l - 1]`, and does it give 0 for `l = r`?
- Is everything that holds a sum 64-bit?
- Does `n = 1` work? The gap loop does not run, `pre = [0]`, and every answer is `pre[0] - pre[0] = 0`.
- Is the output built in 1 buffer?

[[code-tabs]]

All 5 programs do the same: 1 pass to build `pre` over the gaps, then 1 subtraction per question after the swap. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so 3 · 10^13 is safe. Java reads with the `In` reader and prints through a `StringBuilder`.

## Testing / Reflection

Let's run the code on Example 1 and watch the gaps turn into prefix sums, and each question into 1 subtraction.

[[visual:steps-dry-run]]

The 5 gaps give `pre = 0 30 45 45 80 110`. Question `1 6` reads `pre[5] - pre[0]`, question `2 5` reads `pre[4] - pre[1]`, and question `5 3` is swapped to `3 5` and reads `pre[4] - pre[2]`. The answers are 110, 50 and 35.

**Time complexity:** O(n + q). Building `pre` takes `n - 1` steps, and each question takes O(1). For `n = q = 3 · 10^4` that is about 6 · 10^4 steps, against up to 9 · 10^8 for the brute force.

**Space complexity:** O(n) for `h` and `pre`, plus the output.

Interesting observations:

- **The prefix goes over the gaps, not the items.** Choosing what to sum is half the problem; the prefix machinery is the same as always.
- **`n` items have `n - 1` gaps,** and a walk from `l` to `r` crosses `r - l` of them. The `- 1` in `pre[r - 1]` comes straight from this.
- **The absolute value stops the telescoping.** Without it, the sum of differences is just `h[r] - h[l]`.
- **Symmetric costs make order free.** Swapping `l` and `r` is allowed because every gap costs the same both ways.
- **2 indexings, 1 idea.** `pre[r - 1] - pre[l - 1]` over gaps and `cost[r] - cost[l]` over steps are the same numbers with a shifted index.

How we tested it:

- The brute force, walking every question step by step, checked every small test.
- Questions with `l = r` and questions that end on step `n` catch `pre[r] - pre[l - 1]`.
- Paths that go up and down catch a missing absolute value.
- About half of all questions have `l > r`, which catches a missing swap.
- Paths of 0, 10^9, 0, 10^9, ... make every gap 10^9 and catch a 32-bit sum.
- Level paths, where every answer is 0, check that nothing is added by mistake.
- `n = 1` checks the empty gap list.

Common mistakes:

- Using `pre[r] - pre[l - 1]`, which adds 1 gap too many.
- Building the prefix over the heights instead of the gaps.
- Forgetting the absolute value.
- Not swapping when `l > r`.
- Keeping the sums in an `int`.
- Making `pre` 1 box too small, or reading the box after the last gap.

Related problems in this chapter: `rainfall-range-totals` (the plain range sum over items, `pre[r] - pre[l - 1]`), `over-runs-zero-based` (the same range sums with 0-based indices, where the off-by-one moves to the other side), and `xor-range-locks` (prefix XOR instead of prefix sum, with the same indexing care).

Interview follow-ups:

- **What if going up costs 2 units per cm and going down 1 unit per cm?** Then the 2 directions differ. Build 2 prefix arrays, 1 for walking forward along the path and 1 for walking back, each over its own gap costs, and pick the array by the direction of the question. No swap any more.
- **What if a step's height can change between questions?** A single change alters 2 gaps, and every prefix sum after them. Rebuilding is O(n) per change. With many changes you need a structure like a Fenwick tree, which updates and sums in O(log n), and comes later in the course.
- **What if the path is a loop, so Aaji can walk either way round?** The effort the short way is `min(direct, total - direct)`, where `total` includes the gap from step `n` back to step 1.
- **What if the question is "the farthest step Aaji can reach from step `l` with effort `E`"?** `pre` only grows as `i` grows, so you can binary search for the last `r` with `pre[r - 1] - pre[l - 1] ≤ E`. That idea comes with binary search later in this stage.
- **What if you need the walk's highest point too?** That is a range maximum, not a range sum. Prefix sums cannot subtract their way to a maximum; you need a different tool, such as a sparse table.

**Revision card:** gap `i` = `|h[i + 1] - h[i]|` for `i = 1..n - 1`; `pre[0] = 0`, `pre[i] = pre[i - 1] + gap i`; swap so `l ≤ r`; effort = `pre[r - 1] - pre[l - 1]` (gaps `l..r - 1`, 0 when `l = r`); O(n + q), 64-bit; never `pre[r]`, never without `abs`.

**Decide first what you are adding, the items or the gaps between them; then write the range as a list of indices, and the prefix formula follows with no guesswork.**
