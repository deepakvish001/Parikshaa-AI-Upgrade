## Problem

**Given mast heights `h[1..n]`, count the stretches `l..r` with `h[l] = h[r] = max(h[l..r])`: both end masts are the tallest of the stretch (masts in between may tie with them, but not be taller). Single masts count. `n` can be `10^5`, and the count can reach `5000050000`.**

```text
Input              Output
7                  9
5 3 5 6 5 2 5
```

The 7 single masts, the stretch `5 3 5` (masts 1 to 3) and the stretch `5 2 5` (masts 5 to 7): 9 in all. Masts 1 and 5 are both 5, but the 6 between them is taller. Masts 1 and 3 are both 5 with only a 3 between them, so `5 3 5` counts, and the same holds for masts 5 and 7 with a 2 between.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In counting problems with "the maximum", the questions that matter are "does a single element count?", "what if a middle element ties with the ends?" and "how big can the count get?". Each answer changes one line of the final code.

Let's break the statement into its **key parts**:

- A stretch is a **consecutive** block `l..r`; there are `n(n + 1) / 2` of them.
- It is **bookended** when `h[l] = h[r]` **and** that height is the maximum of the stretch.
- Masts in the middle may be **equal** to the ends. Only a **strictly taller** mast in between breaks the stretch.
- A **single mast** (`l = r`) is bookended. So the answer is always at least `n`. Its first and last mast are the same mast, and that mast is certainly the tallest of a stretch that holds only itself.
- We print one number, the **count**.

Two conditions hide in "both ends are the tallest". First, the ends are **equal**: if they were different, the lower one would not be the tallest. Second, **nothing between them is taller**. So a bookended stretch is "two masts of the same height, with no taller mast between them", plus the single masts. The condition is symmetric: if mast `l` can be linked to mast `r`, then `r` can be linked to `l`. So it does not matter from which end we count, as long as every pair is counted at exactly one of its ends. We will count each pair at its right end, while walking from the left.

Before any logic, let's write the shape of the function we will fill in:

```python
def bookend_stretches(h):
    # h: mast heights in order
    # return: the number of l <= r with h[l] == h[r] == max(h[l..r])
    ...
```

We don't know the inside yet. But we already see the shape of the answer: it is a count of **pairs of equal masts that can see each other** over the masts in between, plus `n`.

### Questions about the input

- How many masts? **From 1 to `10^5`.**
- What heights? **Integers from 1 to `10^6`.**
- Can heights repeat? **Yes**, and that is the whole point: only equal heights make stretches longer than one mast.
- Is the row sorted? **No.**
- Can a very tall mast appear anywhere? **Yes**, and it splits the row: no bookended stretch longer than one mast can cross a mast taller than its ends. The tallest mast of the whole row splits everything except the stretches made of masts of its own height.

> **Note:** The questions are short, but each answer can change the solution. "Can a middle mast tie with the ends?" decides whether our stack pops equal heights or keeps them. Here the answer is "ties are allowed", so equal heights must **stay** on the stack and be counted together.

### Questions about the method

- May we check every stretch? **Correct, but `5 · 10^9` of them.** Too slow.
- May we just count pairs of equal heights? **No.** A taller mast between them breaks the pair. That is the trap of this problem; we will see it fail.
- Is there a stack idea in the lesson that fits? **Yes**: "which earlier elements are still visible from here, looking left over everything in between?" Elements that a newer, taller element hides are thrown away for good.

### Questions about the order of work

- Can we count each stretch at its **right** end? **Yes.** Every stretch has exactly one right end, so "the number of stretches that end at mast `r`", summed over `r`, counts each stretch once.
- Then for a fixed `r`, which left ends `l` work? Those with `h[l] = h[r]` and no taller mast between. Our method will keep exactly those candidates ready.

### Questions about the output

- What is the smallest answer? **`n`**: only the single masts, for example when heights strictly rise or strictly fall.
- What is the largest? **`n(n + 1) / 2`**, when all masts have the same height: every stretch is bookended. For `n = 10^5` that is `5000050000`, past `2147483647`. **64-bit.**
- Is the answer unique and exact? **Yes**: it is a plain count, with no modulus and no choice. JavaScript numbers hold it exactly, since it stays far below `2^53`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
h = 7
stretches: 7
answer 1
```

**Why this example?** One mast, one stretch. It checks that single masts count.

```text
h = 4 4
stretches: 4, 4, 4 4
answer 3
```

**Why this example?** Two equal masts: both singles and the pair. All `2 · 3 / 2 = 3` stretches are bookended.

```text
h = 4 9
stretches: 4, 9 (the pair 4 9 has different ends)
answer 2
```

**Why this example?** Different ends never make a bookended pair. Only the singles count.

```text
h = 5 3 5 6 5 2 5
answer 9
```

**Why this example?** It is the first sample: four masts of height 5, but the 6 in the middle splits them into two groups of two. Counting all pairs of 5s would give 6 pairs; only 2 are real.

```text
h = 3 1 2 2 1 3
answer 8
```

**Why this example?** It is the second sample: a pair (the 2s) **inside** a bigger pair (the 3s). The two 1s are not a pair, because the 2s between them are taller.

Let's write down what we notice:

- The answer is `n` (single masts) plus the number of pairs `l < r` with `h[l] = h[r]` and no mast between them taller than `h[l]`.
- Counting at the right end: for each mast `r`, we need the number of earlier masts `l` with the same height and no taller mast between.
- If a mast `j` is lower than some later mast `k`, then `j` can **never** be the left end of a pair whose right end is after `k`: the taller `k` stands between them. Masts that get "hidden" this way can be forgotten.

### Brute force

For each left end, walk right with a running maximum and count the ends that match:

```python
def bookend_stretches(h):
    total = 0
    for l in range(len(h)):
        top = 0
        for r in range(l, len(h)):
            top = max(top, h[r])
            if h[l] == top and h[r] == top:
                total += 1
    return total
```

This is **`O(n^2)`**: `5 · 10^9` steps for `n = 10^5`. A cleverer version walks **left** from each `r` and stops at the first taller mast. On random heights that stops quickly, but on `10^5` equal masts no mast is ever taller, so every walk goes back to the start: still `O(n^2)`. Our anti tests are exactly such rows. Why not random rows? On random heights from 1 to `10^6`, equal heights are rare and a taller mast is usually near, so the walk back stops after a few steps, and the slow method looks fast. Tests must be built for the method they want to stop: here, long runs of equal heights, or heights from a tiny range, where the walks are long.

What could be faster? Let's go through the usual boxes:

- `O(n log n)` with sorting or grouping by height: grouping helps to find equal masts, but not to check "no taller mast between". We would need, for each pair, the maximum of a range.
- `O(n)` with a **hashtable** of counts per height: fast, but it ignores taller masts between, as the next wrong turn shows.
- `O(n)` with a **stack**: keep only the masts that are still "visible" looking left; a taller mast hides everything lower behind it. That is our observation, so this is the box.

> **Note:** Don't decide yet which observation will be useful; list them all. The third observation, "a mast hidden by a later taller mast can be forgotten", is exactly the pop rule of a monotonic stack.

**Wrong turn 1: count pairs of equal heights.** It is tempting: for each height that appears `k` times, there are `k(k + 1) / 2` stretches made of two of those masts (or one). On the first sample, height 5 appears 4 times: `4 · 5 / 2 = 10`, plus 1 each for 3, 6 and 2: 13. The true answer is 9. The pairs (1, 5), (1, 7), (3, 5) and (3, 7) all have the 6 between them. **Lesson: equal ends are necessary, not enough. The condition "nothing taller between" is what makes the problem a stack problem.**

**Wrong turn 2: forget the single masts.** If we only count pairs `l < r`, every answer is exactly `n` too small. It is easy to miss, because a single mast does not feel like a "stretch with two ends". The statement says it plainly, and the first example checks it. **Lesson: when a definition says `l ≤ r`, the case `l = r` is part of the answer.**

### Optimal

Walk the masts from left to right. Keep a stack of the masts that can **still** be left ends for future right ends. Which masts are those? A mast `j` can still be a left end if no later mast so far is taller than it. If some later mast `k` is taller, then for every future right end `r > k`, the mast `k` stands between `j` and `r`, taller than `h[j]`, so the pair `(j, r)` is broken. So:

**Rule 1:** when a new mast `x` arrives, every mast on the stack that is **strictly lower** than `x` is hidden for good. Pop it.

What remains on the stack is never lower than any mast after it: from bottom to top, heights do not rise. Equal heights can sit next to each other; let's **group** them into one entry `(height, count)`. Then the heights on the stack strictly fall from bottom to top, and each entry says how many masts of that height are still usable as left ends.

**Rule 2:** after popping, if the top has the same height as `x`, then `x` joins that group: `count + 1`. Otherwise `x` starts a new group `(x, 1)`.

**Rule 3:** the number of bookended stretches that **end** at `x` is the count of `x`'s group, after `x` has joined it. That count includes `x` itself (the single mast) and every earlier mast of the same height that is still visible: exactly the valid left ends.

Why are these exactly the valid left ends? Take an earlier mast `l` with `h[l] = x`.

- If no mast between `l` and `x` is taller than `x`, then `l` was never popped (it is popped only by a strictly taller mast), so it is in the group of height `x` on the stack. Counted.
- If some mast `k` between them is taller than `x`, then `k` popped `l` (or popped the group that `l` was in) when it arrived. When `x` arrives, `k` (or something at least as tall as `k`) is still on the stack, above where `l` was, so `x` starts a new group or joins a newer one that does not contain `l`. Not counted.

And masts with a different height are never in `x`'s group. So the count is exactly right.

Here is the walk on the first sample, `5 3 5 6 5 2 5`. The stack is written bottom to top as `height(count)`.

```text
mast  x   pops            stack after         adds   total
1     5   -               5(1)                1      1
2     3   -               5(1) 3(1)           1      2
3     5   3(1)            5(2)                2      4
4     6   5(2)            6(1)                1      5
5     5   -               6(1) 5(1)           1      6
6     2   -               6(1) 5(1) 2(1)      1      7
7     5   2(1)            6(1) 5(2)           2      9
answer 9
```

At mast 3, the 3 is popped (lower than 5) and mast 3 joins the group of mast 1: count 2, so two stretches end here, `5` alone and `5 3 5`. At mast 4, the 6 pops the whole group of 5s: masts 1 and 3 are hidden for good. At mast 5, a new group of 5s starts, under the 6. At mast 7, the 2 is popped and mast 7 joins mast 5's group: count 2 again. The pairs across the 6 never appear.

Compare that with `4 1 4 3 4 1 4`, where four masts of height 4 have only lower masts between them:

```text
mast  x   pops            stack after         adds   total
1     4   -               4(1)                1      1
2     1   -               4(1) 1(1)           1      2
3     4   1(1)            4(2)                2      4
4     3   -               4(2) 3(1)           1      5
5     4   3(1)            4(3)                3      8
6     1   -               4(3) 1(1)           1      9
7     4   1(1)            4(4)                4      13
answer 13
```

Nothing taller than 4 ever comes, so the group of 4s is never popped and its count grows to 4. The 4s add `1 + 2 + 3 + 4 = 10`, the three lower masts add 1 each: 13. Every pair of 4s is bookended here, which is exactly what the "pieces" view below predicts: one piece with `k = 4` masts of height 4.

And the second sample, `3 1 2 2 1 3`:

```text
mast  x   pops            stack after         adds   total
1     3   -               3(1)                1      1
2     1   -               3(1) 1(1)           1      2
3     2   1(1)            3(1) 2(1)           1      3
4     2   -               3(1) 2(2)           2      5
5     1   -               3(1) 2(2) 1(1)      1      6
6     3   1(1), 2(2)      3(2)                2      8
answer 8
```

The pair of 2s is counted at mast 4. The two 1s are never in one group: mast 3 (a 2) popped the first 1 before the second 1 arrived. At mast 6, everything lower than 3 is popped and mast 6 joins mast 1's group: the outer pair `3 ... 3`.

> **Note:** Grouping equal values into `(value, count)` is a standard trick for monotonic stacks with ties. It keeps the stack strictly monotonic and turns "how many equal elements are visible?" into one number you can read off the top.

**Wrong turn 3: pop equal heights too.** If the pop condition were `top ≤ x`, an equal mast would pop the group instead of joining it, and every group would have count 1. Each mast would add 1, and the answer would always be `n`: no pairs at all. With `top < x`, equal masts survive and are counted. **Lesson: the comparison in the pop decides what "hidden" means. Here an equal mast does not hide anything, because ties are allowed between the ends.**

**Wrong turn 4: a 32-bit count.** With all masts equal, the stack holds one group whose count grows `1, 2, 3, ..., n`, and the total is `n(n + 1) / 2`. For `n = 10^5` that is `5000050000`. In Java or C++ an `int` total wraps around. **Lesson: the largest answer is reached by the most "tied" input; size the counter for that one.**

Let's also state the stack's promise precisely and prove it, because the whole method rests on it.

**Invariant.** After processing masts `1..r`, the stack holds one group for each height `v` that has at least one **visible** mast, where a mast `j ≤ r` is visible if no mast in `j + 1..r` is strictly taller than it. The group's count is the number of visible masts of height `v`, and the groups are ordered by position, with heights strictly falling from bottom to top.

*Start:* the empty stack is right for zero masts. *Step:* mast `r + 1` with height `x` arrives. Every visible mast strictly lower than `x` stops being visible, because `x` is now after it and taller; all such masts sit in groups at the top (heights fall towards the top), and we pop exactly those groups. Masts of height `x` or taller stay visible, since `x` is not taller than them. Mast `r + 1` itself is visible (nothing comes after it yet). If the new top has height `x`, it joins that group; otherwise it starts a new group, which is lower than everything below it. The invariant holds again.

And a mast `l` is a valid left end for the right end `r + 1` exactly when `h[l] = x` and nothing between is taller than `x`, that is, exactly when `l` is a visible mast of height `x` after step `r + 1` (including `l = r + 1`). That is the count of the top group. So the method is correct.

**A second way to count, to check the first.** Fix a height `v`. Look at the masts of height `v`, and cut the row at every mast **taller** than `v`. Inside one piece, the masts of height `v` can all pair with each other, since nothing between them is taller. If a piece holds `k` masts of height `v`, it gives `k(k + 1) / 2` bookended stretches (pairs and singles). Masts of height `v` in different pieces never pair.

On the first sample, height 5 sits at masts 1, 3, 5, 7, and the only taller mast is the 6 at mast 4. So the pieces hold `{1, 3}` and `{5, 7}`: `3 + 3 = 6` stretches. Heights 3, 6 and 2 appear once each: `1 + 1 + 1`. Total 9. The same answer, reached by grouping by height. This method is correct, but finding "the taller masts between" for every height needs extra work (for example sorting by height and keeping the cut points). The stack does all of it in one pass: popping a group **is** the cut by a taller mast, and the count of the group is the `k` of the current piece, growing one mast at a time. Adding `1, 2, ..., k` as the piece grows gives exactly `k(k + 1) / 2`.

This also explains the stack's counts in a sentence: **the count of a group is the number of masts of that height in the current piece**, the piece that started after the last taller mast.

Two extreme rows make the rules concrete. On `2 2 2 2 2 2` nothing is ever popped; one group grows to count 6, and the total is `1 + 2 + 3 + 4 + 5 + 6 = 21 = 6 · 7 / 2`. On `5 4 3 2 1` nothing is ever popped either, but every mast starts its own group with count 1, and the total is `5`: only singles. On `1 2 3 4 5` every mast pops the one before it, the stack never holds more than one group, and the total is again `5`.

**Wrong turn 5: one stack entry per mast, and count only the top.** Without grouping, the stack holds one entry per mast, with equal heights side by side (popping only strictly lower ones). A new mast of height `x` then has several equal entries at the top, and the right count is the number of them. Counting only the top one gives "1 or 2" instead of "1 plus all visible equal masts". Counting all of them by walking down the equal entries is correct, but on `10^5` equal masts that walk is `O(n)` per mast, `O(n^2)` in all. Grouping turns that walk into reading one number. **Lesson: when many equal items pile up on a stack, store them as one item with a count.**

Pseudocode:

```text
stack = empty                       # pairs (height, count), heights strictly falling
total = 0
for x in h:
    while stack not empty and top.height < x:
        pop
    if stack not empty and top.height == x:
        top.count += 1
    else:
        push (x, 1)
    total += top.count
return total
```

Every mast is pushed at most once (as a new group or by joining one) and every group is popped at most once, so the walk is **`O(n)`**.

Why does that make the whole walk linear? The `while` loop can pop many groups for one mast, which looks expensive. But each group is created once (by the mast that started it) and popped at most once. So the total number of pops over the whole walk is at most the number of groups ever created, at most `n`. Add one push or increment per mast, and the total work is at most `2n` stack operations, however the pops are spread out.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Does the pop use `<` (strictly lower), so that equal heights stay? Yes.
- After popping, is the equal-height check done on the **new** top? Yes.
- Is the count increased **before** it is added to the total, so that the mast itself is included? Yes; that is how single masts are counted.
- Are the counts and the total 64-bit? Yes. A single group's count is at most `n`, but the total is up to `5 · 10^9`.
- Is the total read from the top group (the group `x` just joined or started)? Yes.

We keep two parallel arrays, `st_h` for the heights of the groups and `st_c` for their counts. In C and Java they are plain arrays with a `top` index, at most `n` entries. The heights fit in `int`; the counts could too (a count is at most `n`), but we keep them 64-bit so that `total += count` never mixes types. Input is one line of up to `10^5` numbers; the fast readers of each language handle it easily.

A last check before the code: on the second sample, the count added at mast 6 is 2. That is mast 6 alone and the stretch from mast 1 to mast 6. Mast 1 is still in the group of 3s because nothing taller than 3 came between; the 1s and 2s between were popped by mast 6 itself, which does not matter for mast 1. Popping removes masts that are **lower** than the new one, never the equal ones that it pairs with.

[[code-tabs]]

The code is a handful of lines. The thinking was in "count at the right end", "a taller mast hides everything lower behind it" and "group the equal ones".

> **Note:** The stack's counts are not "how many masts of this height there have been", but "how many are still visible". A taller mast resets the visible count by popping the group; a new group of the same height later starts again from 1. That is what the hashtable in wrong turn 1 could not express.

## Testing / Reflection

Let's watch the code on the first sample: the groups on the stack after each mast, and the number of stretches that end there.

[[visual:mast-bookends-dry-run]]

### What is the time complexity?

Each mast causes at most one push (or one increment), and each group is popped at most once. The time complexity is **`O(n)`**, about `2 · 10^5` simple steps for `n = 10^5`.

```text
method                      10^5 equal masts
every stretch               about 5 * 10^9 steps
walk back from every mast   about 5 * 10^9 steps
stack of groups             about 2 * 10^5 steps
```

All five references run in a few milliseconds of real work on `10^5` masts; most of the time is spent reading the input. The slow methods, in contrast, do `5 · 10^9` steps on the equal row, which no language can do in the time limit.

### What is the space complexity?

`O(n)` in the worst case: a strictly falling row keeps every mast as its own group. With grouping, a row of equal masts needs only one entry.

### Interesting observations

- A bookended stretch is a pair of equal masts that "see" each other over the masts between, the same idea as people in a queue who can see each other, but with equal heights **not** blocking.
- The answer splits as `n + (number of good pairs)`. The single masts are the "diagonal" of the count; it is useful to check them separately.
- The stack's counts give more than the total: the count added at mast `r` is the number of bookended stretches ending at `r`. Printing those numbers answers "for each mast, how many earlier masts can link to it?".
- The heights only matter through comparisons. Doubling every height, or replacing heights by their ranks, gives the same answer.
- The stack never needs the positions of the masts, only heights and counts. That is unusual among the stack problems of this chapter, where indices are stored to measure widths. Here nothing is measured; we only count.
- This is not a "contribution by the maximum" count of the lesson's kind. There, each subarray was given to its maximum and the borders were found with two walks. Here a stretch qualifies only if its maximum sits at **both** ends, so most subarrays do not qualify at all, and we count the qualifying ones directly at their right ends. Different questions about the same "maximum" need different groupings.
- The problem is close to "how many people in a queue can see each other": there two people see each other if nobody between is taller than the shorter of the two. Our condition is stricter: both must be the same height. The stack of groups handles both; only what is counted changes.
- Each mast adds at least 1 (itself) and at most its position (all earlier masts equal and visible). So the answer always lies between `n` and `n(n + 1) / 2`, the two bounds reached by strictly rising and all-equal rows.
- A very tall mast is a reset button: it pops every group, and nothing before it can ever pair with anything after it, except masts at least as tall. Rows with many tall "walls" split into independent pieces, and the answer is the sum over the pieces.
- The worst case for time (equal masts) is the best case for the stack size (one group), and the worst case for the stack size (strictly falling) is the best case for the answer (only `n`).

### Common mistakes

- Counting pairs of equal heights without checking for taller masts between: 13 instead of 9 on the first sample.
- Forgetting single masts: every answer is `n` too small.
- Popping equal heights (`≤`): no pairs are ever counted.
- An `int` total: `10^5` equal masts give `5000050000`.
- Adding the count **before** incrementing it: each mast forgets itself, the same as forgetting single masts.
- Keeping one stack entry per mast instead of groups, and then counting only the top entry: equal masts deeper in the stack are missed. (With one entry per mast you must count all equal entries at the top, which can be slow.)
- Walking back from each mast: correct, but `O(n^2)` on equal masts.
- Popping on the wrong side, for example "pop while the top is **taller**": then the stack keeps rising heights, and a short mast hides a tall one, which is the opposite of what the masts do. Draw two masts and a taller one between them before writing the comparison.

How sure can we be? A **stress test** against the brute force: thousands of random rows of up to 12 masts with heights from 1 to 3 (to get many ties and many "walls" between them). All four wrong ideas fail within a few rows. Add rows of equal masts, where the answer must be exactly `n(n + 1) / 2`.

How are the large tests built? Rows of `10^5` masts with heights only 1 to 3 (and 1 to 2), so groups are formed, broken and formed again all the time; `10^5` equal masts, where the answer is the largest possible and walking back from every mast is slowest; rows with equal tall "walls" and random lower masts between, so that the walls pair with each other across many lower masts; and a falling row, where every mast is its own group and the stack is as deep as it gets.

> **Note:** From the science of learning: after this problem, try to explain to yourself in one sentence what the count of a stack group means. "The number of masts of that height since the last taller mast" is such a sentence. If you can say it, you can rebuild the code from it.

### Edge cases our tests check

One mast, two equal and two different masts, the tallest heights at both ends, rising and falling rows, all equal, a tall mast splitting two equal groups, four equal masts with lower masts between, groups that end when a taller mast comes, three equal masts, a lower pair inside a higher pair, `10^5` equal masts (`5000050000`), long runs of equal heights, equal tall "walls" with random masts between, rare very tall masts, and rows where walking back from every mast runs out of time.

### Interview follow-ups

- "Middle masts must be **strictly** lower than the ends." Then two equal masts with another equal mast between are not a pair, so only the **nearest** visible equal mast can pair with `x`. Add 1 for the single mast, plus 1 if the top group has height `x`, and then replace that group by `(x, 1)`: the older equal masts are now hidden by `x` itself. On `3 1 3 1 3` this gives `5 + 2 = 7` instead of 8: the outer pair is broken by the middle 3.
- "Count pairs of masts that can see each other, where a mast sees another if nothing between is taller than the **lower** of the two." Now unequal pairs also count. Each new mast sees every mast it pops, the top group of equal height, and one taller mast below (if any). The same stack of groups counts it in `O(n)`.
- "For each mast, print how many bookended stretches end at it." Print the counts you add, instead of only their sum. On the first sample those counts are `1 1 2 1 1 1 2`, and their sum is the answer 9.
- "Heights change one at a time, and the count is asked after each change." A change can create or break pairs far away; recomputing is `O(n)` per change. Faster methods need segment trees that store, for each range, its maximum and how many times it appears; a much harder topic.
- "Count stretches whose two ends are the **minimum**." Turn every comparison around: pop strictly higher masts, group equal ones.
- "Count only the stretches with at least two masts." That is the answer minus `n`. Small changes in the definition often shift the answer by an easy term; check whether a known count can be subtracted before you change the method.
- "The masts stand in a circle." Then a stretch can wrap around. One way is to cut the circle at a tallest mast, which no bookended stretch of lower masts can cross, and treat the rest as a row; the stretches made of masts of the tallest height need separate care, since they can wrap past the cut.
- "The longest bookended stretch." For each group, remember the position of its **first** visible mast. When a mast joins a group, the stretch from that first mast to the new one is the longest bookended stretch ending here. Keep the best length. Still `O(n)`.
- "For each mast, how many bookended stretches **start** at it?" Walk from the right with the same stack; the count added at mast `l` is then the number of stretches starting at `l`. Running the method in both directions gives both numbers per mast.

**Reflection links a new idea to an old one: the lesson's stack threw away every element that a newer, larger one hides, and here grouping equal heights into one entry with a count turns that same stack into a counter, so each mast reads off, in `O(1)`, how many equal masts are still visible to its left.**
