## Problem

**Slab `i` is `a[i]` centimetres high. Change the heights so that they never go down from the road to the temple. Each centimetre up or down costs ₹1. Print the smallest total cost.**

```text
Input          Output
1              7
5
4 7 2 5 3
```

One best plan is `4 4 4 4 4`: lower the 7 by 3, raise the 2 by 2, lower the 5 by 1 and raise the 3 by 1, for `3 + 2 + 1 + 1 = 7`. Another best plan is `4 4 4 5 5`: `3 + 2 + 0 + 2 = 7`. No plan is cheaper.

Here is the gali drawn from the side, before and after the plan `4 4 4 4 4`. Each column is a slab, and `#` marks a centimetre of stone.

```text
before:  4 7 2 5 3          after:  4 4 4 4 4
7          #
6          #
5          #     #
4        # #     #                 # # # # #
3        # #     # #               # # # # #
2        # # # # #                 # # # # #
1        # # # # #                 # # # # #
```

The 7 loses 3 centimetres, the 5 loses 1, the 2 gains 2 and the 3 gains 1. The road side of the gali never has to go down.

## Understand The Problem

Let's not jump to code. Two things make this problem harder than it looks. First, a slab can go **up or down**, and the best plan often does both in the same gali. Second, the right height for an early slab depends on slabs far ahead: a low slab near the temple can force a whole stretch of earlier slabs down. A method that decides each slab once, from left to right, without a way to change its mind, will fail. The fast method we will build does decide from left to right, but it keeps a heap that lets it change its mind for free.

> **Note:** In an interview, when the cost is a sum of `|a[i] - b[i]|` and the new values must be sorted, say the words "convex cost" and "median". The best single value for a group of numbers under `|·|` cost is their median, and the whole problem is about how groups of slabs end up sharing one height.

Let's break the statement into its **key parts**:

- There are `n` slabs in a row, with heights `a[0..n-1]`.
- We choose new heights `b[0..n-1]` with `b[0] ≤ b[1] ≤ ... ≤ b[n-1]`. **Equal** neighbours are allowed.
- The cost is `|a[0] - b[0]| + ... + |a[n-1] - b[n-1]|`: one rupee per centimetre, up or down.
- The new heights can be **any** whole numbers, not only heights from the input.
- We print the **smallest cost**, not the plan.
- The cost can reach about `5·10^4 · 10^6 = 5·10^10`: **64-bit**.

Before any logic, let's write the shape of the function we will fill in:

```python
def cheapest_cost(a):
    # a[i]: the height of slab i, from the road to the temple
    # return: the smallest sum of |a[i] - b[i]| over all non-decreasing b
    ...
```

We don't know the body yet. But we know it takes one gali and returns one number.

### Questions about the input

- Can heights be 0? **Yes**, from 0 to `10^6`.
- Can neighbouring slabs already be equal? **Yes**, and that is already fine.
- Can `n` be 1? **Yes.** Then the answer is 0.
- Are the heights in any order? **Yes**, any order. They may already be sorted (answer 0), or fully reversed.

### Questions about the plan

- Must the new heights be different from each other? **No.** `b[i] = b[i + 1]` is fine. (If the gali had to go **strictly** up, there is a trick for that; see the follow-ups.)
- Can a new height be outside the old range, like below every `a[i]`? It is allowed, but it never helps: moving such a height back into the range only lowers the cost.
- Do we print the plan? **No.** Only the cost.

### Questions about the size

- How many slabs? Up to `10^5` in a gali and `10^5` over the whole file.
- How many different heights? Also up to `10^5`. So a table with one row per slab and one column per height has `10^10` cells: too slow.

### Questions about the cost

- Does raising cost the same as lowering? **Yes**, ₹1 per centimetre either way. This symmetry is what makes "the pair costs `high - low` wherever it meets" true.
- Is the cost of a slab counted once, however many times we "change our mind" about it? **Yes.** Only the final height matters: `|a[i] - b[i]|`. Our method will move groups around in its head many times, but it only ever pays for the final distances.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
heights: 3 1 0
only raise (3 3 3):  0 + 2 + 3 = 5
only lower (0 0 0):  3 + 1 + 0 = 4
best (1 1 1):        2 + 0 + 1 = 3
```

**Why this example?** It kills the two simplest plans at once. "Raise every slab to the highest one before it" costs 5. "Lower every slab to the lowest one after it" costs 4. Even the cheaper of the two is wrong: the best plan lowers the 3 **and** raises the 0, meeting at 1, for 3.

```text
heights: 6 5 3 1
best: every slab at one height t between 3 and 5
t = 3:  3 + 2 + 0 + 2 = 7
```

**Why this example?** The heights only go down, so every slab must end at the **same** height. The best common height for a group under `|·|` cost is a **median** of the group: here any `t` from 3 to 5 gives 7. It shows that the answer is about groups of slabs that share a height, and their medians.

```text
heights: 1 1 1 0
best: raise the last slab: 1 1 1 1  ->  1
```

**Why this example?** One low slab at the end. Lowering the three 1s costs 3, raising the 0 costs 1. The method must be able to choose "raise the newcomer" as well as "lower the old ones".

We will use the first sample for the hand run: it has a big bump (7), a deep dip (2), and a late dip (3) that changes the picture again.

Some observations:

- If the heights are already non-decreasing, nothing needs to change: cost 0.
- When two slabs are "in the wrong order" (a higher one before a lower one), they must **meet**: the earlier one ends at most as high as the later one. Whatever height `m` they meet at, between the two, the cost for that pair is the same: `(high - m) + (m - low) = high - low`.
- There is always a best plan whose heights all come from the input. Picture a group of slabs that share one height in the plan: moving that shared height to the median of their old heights never costs more, and the median is one of the old heights. (Moving a group's height can bump into the next group, but then the two groups merge, and the same argument repeats.)

The last observation tells us that a slow but correct method only needs to try the heights that appear in the input.

Let's make that last observation concrete, because the brute force depends on it. Take `6 5 3 1` again. All four slabs must share one height `t`. The cost is `|6 - t| + |5 - t| + |3 - t| + |1 - t|`. As `t` goes up by 1, every slab above `t` saves 1 and every slab at or below `t` costs 1 more. So the cost goes down while more than half of the slabs are above `t`, and up once more than half are at or below it. The bottom is at a **median**: any `t` from 3 to 5 gives 7, and 3 and 5 are heights from the input. In a longer gali the plan splits into several such groups, each sitting at its own median, and each median is an old height. That is why trying only the old heights loses nothing.

### Brute force

The simplest correct method is **dynamic programming** over the heights. Sort the distinct heights into a list `vals`. Then, slab by slab, keep `best[j]`: the cheapest cost for the slabs so far, if the last slab ends at height `vals[j]` **or lower**.

```python
vals = sorted(set(a))
best = [abs(a[0] - v) for v in vals]
best = prefix minimum of best
for x in a[1:]:
    cur = [best[j] + abs(x - vals[j]) for j in range(len(vals))]
    best = prefix minimum of cur
answer = best[-1]
```

Why the "or lower" and the prefix minimum? If the new slab ends at `vals[j]`, the slab before it may end at any height up to `vals[j]`, and `best[j]` already holds the cheapest of those. Here is the table for the first sample, with `vals = 2 3 4 5 7`:

```text
slab x   best[2]  best[3]  best[4]  best[5]  best[7]
4        2        1        0        0        0
7        7        5        3        2        0
2        7        6        5        5        5
5        10       8        6        5        5
3        11       8        7        7        7
```

The answer is the last cell, 7. Read one cell: after the slab with height 2, `best[3] = 6` means "the first three slabs, all at most 3, cost 6 at the cheapest", for example `3 3 3` with `1 + 4 + 1 = 6`.

Look at how the table changes from row to row. Each row only grows towards the left (low heights cost more) and stays flat towards the right once the last slab is free to be as high as it likes. The last column is always the answer so far. Notice also that the row after the slab with height 2 is `7 6 5 5 5`: if the gali so far must end at height 2, the cheapest is 7 (`2 2 2`: `2 + 5 + 0`), and if it may end at 4 or more, the cheapest is 5 (`4 4 4`: `0 + 3 + 2`). Each cell is a small optimisation of its own, and the table answers all of them at once.

It is correct, and our `brute.py` uses it. But it does `n · m` work, where `m` is the number of different heights. With `10^5` slabs of `10^5` different heights, that is `10^10` steps: far too slow. That is the slow idea of this problem, and our anti tests are built to stop it.

### Optimal

We want one pass from the road to the temple, with a little memory that lets us change our mind. Here is the method, and then we will see why it works.

Keep a **max-heap** of numbers we will call **levels**, and a running `cost`. For each slab `x`:

1. Push `x` into the heap.
2. Look at the top of the heap, the highest level. If it is above `x`, pay `top - x`, pop the top, and push `x` again.

```python
for x in a:
    heapq.heappush(heap, -x)       # Python's heapq is a min-heap: store -level
    top = -heap[0]
    if top > x:
        cost += top - x
        heapq.heapreplace(heap, -x)
return cost
```

That is all. The answer is `cost`.

**Why pay `top - x`?** The top is the highest level so far, and `x` is lower. Somewhere before this slab there is a slab that ends at least at height `top` if nothing changes, and this slab is lower: the pair is in the wrong order, so they must meet somewhere between `x` and `top`. As we saw, whatever the meeting height, the pair costs exactly `top - x`. So we can pay it now, without deciding where they meet.

**Why push `x` again in place of `top`?** The pair will meet somewhere in `x .. top`, and we have not chosen where. The cheapest choice for the future is the **lowest** one, `x`, because a later slab that is even lower would then have less to climb. So the old top is not "at `top`" any more: it can be as low as `x` for free. We record that by replacing `top` with `x`. Together with the `x` pushed in step 1, the heap now holds `x` twice: one for the new slab and one for the old slab that came down to meet it.

This is a **regret greedy** in disguise. The heap never fixes where a pair meets. It only remembers how low each group could still go for free, and when a later slab is lower still, the payment `top - x` moves the cheapest group down. If later slabs are all high, nothing more is paid, and the pairs simply meet wherever is convenient.

### Why only the top matters

The heap holds many levels, but each step looks only at the highest. Why is that enough? A new slab `x` only conflicts with slabs that could end **above** it. The highest level is the group with the most room to come down, and it is also the first one that must come down if the gali is to stay non-decreasing at `x`. If the top is not above `x`, no group is, and nothing must change. If it is, we pay exactly one meeting, with that group. Other levels may also be above `x`, but they need no payment yet: the new slab does not have to stay at `x`, it can rise to meet them, and the pair that just met can sit anywhere up to `top`. Whether that rising is ever needed depends on slabs we have not seen. The formula in the next part shows exactly how those levels are counted. A heap is the cheapest structure that always shows the highest level, which is all we need.

### What the heap really means

The short loop hides a precise meaning. After any number of slabs, with heap `H` and running `cost`, this is true:

```text
cheapest cost for the slabs so far, if the last slab must end at height v or lower
    = cost + sum over every level L in H with L > v of (L - v)
```

Read it like this: `cost` is what we have already paid, and each level above `v` would cost `L - v` more if the gali had to stay at or below `v`. When `v` is very high, no level is above it, and the cheapest cost is just `cost`. That is why the answer is `cost` at the end.

Let's check it on the first sample. At the end the heap holds `4 3 3 2 2` and `cost = 7`.

```text
v = 7:  7 + 0                          = 7     (DP table: best[7] = 7)
v = 4:  7 + 0                          = 7     (best[4] = 7)
v = 3:  7 + (4 - 3)                    = 8     (best[3] = 8)
v = 2:  7 + (4 - 2) + (3 - 2) + (3 - 2) = 11   (best[2] = 11)
```

Every value matches the last row of the DP table. The heap of five numbers holds the whole row of the table, for every height at once.

Why is the meaning kept by the loop? Write `F(v)` for the cheapest cost with the last slab at most `v`, and `F'` for the same after adding the new slab `x`. The new slab ends at some height `u ≤ v`, and the slabs before it end at most at `u`, so `F'(v)` is the smallest value of `F(u) + |x - u|` over `u ≤ v`. There are two cases.

- **The top is not above `x`.** Every level is at most `x`, so `F(u)` only grows as `u` goes below `x`, and `|x - u|` grows too. So for `v ≥ x` the best `u` is `x`, with `F(x) = cost`; and for `v < x` the best `u` is `v` itself, giving `F(v) + (x - v)`. Both are exactly the formula with `x` added to the heap and no payment. That is step 1 alone.
- **The top is above `x`.** Now moving `u` up from `x` towards `top` lowers `F(u)` by at least 1 per step (at least one level, the top, is above `u`) and raises `|x - u|` by exactly 1, so the sum does not grow until `u` passes the second highest level. The smallest possible value is `cost + (top - x)`. Working through the formula, removing `top` and adding `x` twice gives exactly `F'` for every `v`: below `x` the two copies of `x` add `2(x - v)`, and the missing `top` removes `top - v`, for a net change of `x - v` plus the payment `top - x`, the same as `F(v) + (x - v)`. That is steps 1 and 2.

You do not need to repeat this algebra in a contest. But it is good to know that the three lines of the loop are not a lucky trick: they are the DP table, stored in a compact way, updated in `O(log n)` per slab.

> **Note:** This way of storing a whole convex function by the points where its slope changes is often called **slope trick**. Here every level in the heap is a point where the slope of `F` changes by 1. You will meet it again in harder problems; this gali is its friendliest form.

Let's run the loop by hand on the first sample, `4 7 2 5 3`.

```text
slab x   push x       top   top > x ?   pay    heap after (high to low)   cost
4        4            4     no          -      4                          0
7        7 4          7     no          -      7 4                        0
2        7 4 2        7     yes         5      4 2 2                      5
5        5 4 2 2      5     no          -      5 4 2 2                    5
3        5 4 3 2 2    5     yes         2      4 3 3 2 2                  7
```

The cost is 7. Look at the third row: the 7 and the 2 are in the wrong order, so they must meet somewhere in `2 .. 7`, and that costs 5 wherever they meet. The 7 is replaced by 2: from now on that pair can sit as low as 2 for free. In the last row the 5 and the 3 meet, for 2 more. Nothing ever decided the final heights, yet the cost is right.

Now the examples from before, run the same way:

```text
3 1 0:      after 3: [3]        cost 0
            after 1: [1 1]      cost 2   (3 and 1 meet)
            after 0: [1 0 0]    cost 3   (1 and 0 meet)        -> 3

6 5 3 1:    after 6: [6]        cost 0
            after 5: [5 5]      cost 1
            after 3: [5 3 3]    cost 3
            after 1: [3 3 1 1]  cost 7                         -> 7

1 1 1 0:    after 1 1 1: [1 1 1]   cost 0
            after 0: [1 1 0 0]     cost 1                      -> 1
```

In `3 1 0`, the second payment moves the group `3, 1` (already meeting somewhere in `1..3`, now recorded at 1) together with the new 0: the pair `1, 0` costs 1 more. The heap never needed to know that the plan `1 1 1` exists.

These three galis are also the second sample: `3 1 0`, `6 5 3 1` and a third, `1 2 2 5`, which is already non-decreasing. For `1 2 2 5` every push puts the new slab on top, nothing is ever above it, and the cost stays 0.

One more run shows a newcomer being **raised** a lot. Take `2 9 8 1`:

```text
slab x   heap after (high to low)   cost
2        2                          0
9        9 2                        0
8        8 8 2                      1     (9 and 8 meet: 1)
1        8 2 1 1                    8     (the 8s and the 1 meet: 7)
```

The answer is 8, and the plan is `2 8 8 8`: lower the 9 by 1 and raise the last slab from 1 all the way to 8. Lowering the 9 and the 8 down to 1 would cost `8 + 7 = 15`. The heap paid `8 - 1 = 7` for the last slab without deciding whether the 8s come down or the 1 goes up; the cheapest way turned out to be "the 1 goes up", and the cost is right either way.

### Five wrong turns

**"Only raise" or "only lower", or the cheaper of the two.** "Raise each slab to the highest slab before it" is the first idea most people write, because it is one line with a running maximum. "Lower each slab to the lowest slab after it" is its mirror. Neither one can raise some slabs and lower others, and the best plan often does both. On `3 1 0`, raising costs 5, lowering costs 4, and the true answer is 3. **Lesson: when moves in both directions cost the same, a plan that only moves one way is almost never best; look for the meeting point.**

**Forgetting to push `x` back after paying.** The loop pushes `x`, and when the top is above `x`, it pays and pops the top. If it does not push `x` again, the pair that just met has only **one** level left in the heap, as if one of the two slabs had vanished. A later, even lower slab then moves only one of them, and the cost comes out too small. On `6 5 3 1` that version prints 5 instead of 7: no plan is that cheap.

**The DP over heights on the large tests.** It is the right answer, and on small tests it is the best check for the heap. With `10^5` different heights it is `10^10` steps.

A fourth, quieter mistake is the type of `cost`. A saw-shaped gali `1000000 0 1000000 0 ...` of `10^5` slabs costs about `5·10^10`, which does not fit into a 32-bit `int`.

A fifth tempting idea is to **fix each bad pair locally**: walk the gali, and whenever `a[i] < a[i - 1]`, set both to one of the two values and move on. It looks like the heap method, but it forgets the past: once a pair is fixed, it is never moved again. On `3 1 0`, it fixes `3 1` to `1 1` (cost 2), then sees `1 0` and fixes it to `0 0` (cost 1 more), but now the plan is `1 0 0`, which still goes down at the start. To repair that it must move the first slab again. The heap does exactly that bookkeeping for us: a group that already met stays in the heap at its lowest free level, ready to move again.

We checked the heap method against the DP and against an exhaustive search over all non-decreasing plans with heights 0 to 6, on thousands of random galis with up to 6 slabs. All agree. The "cheaper of raise and lower" rule fails on more than one gali in ten, and the missing push-back fails on many falling galis, which is where the counter-examples above come from.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the heap a **max-heap**? Yes. In Python, `heapq` is a min-heap, so we store `-x`; in Java, `PriorityQueue` needs `Collections.reverseOrder()`; in C++, `priority_queue` is already a max-heap.
- Do we push `x` **first**, and then compare it with the top? Yes. If `x` is the highest so far, it is the top itself and nothing is paid.
- When the top is above `x`, do we pay `top - x`, pop the top **and push `x` again**? Yes, so `x` ends up in the heap twice.
- Is `cost` a 64-bit number? Yes.

[[code-tabs]]

The C version writes its own max-heap, because C has no priority queue, and the JavaScript version uses a tiny heap class. In JavaScript the cost stays below `2^53`, so a plain `Number` is exact. In Python, `heapq.heapreplace` pops the top and pushes the new value in one step.

Reading the input fast matters on the large files: a gali of `10^5` slabs is one long line. In Python we read all of standard input at once and split it; in Java the `In` class reads tokens through a `BufferedReader`; in C++ we turn off the sync with C streams. None of the languages needs recursion or deep stacks here, and the heap never holds more than `n` numbers, so memory is small.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each slab is pushed into the heap, and when the highest level is above it, the gap is paid and the highest level is replaced by the new slab.

[[visual:gali-dry-run]]

When you read the frames, keep two numbers in mind: the top of the heap before the payment, and the slab height `x`. A fix frame always adds `top - x` to the cost, and after it the top is lower than before. A push frame without a fix means the gali is still going up, or level, at this slab.

### What is the time complexity?

Each slab does one push, at most one pop and at most one more push. Each heap operation is `O(log n)`. So the time complexity is `O(n log n)` per gali, and `O(N log N)` over the file with `N ≤ 10^5`.

### What is the space complexity?

The heap holds one level per slab: `O(n)`.

### Interesting observations

- The heap never decides the final heights. It only keeps enough information to know the cheapest cost for every possible height of the last slab.
- The final answer only needs `cost`, but the heap at the end also tells the cheapest cost if the gali had to end **at or below** any height `v`: `cost + sum of (L - v)` over the levels above `v`.
- The payments are always "pair meets pair". A fix never needs to know which old slab the top level came from, only that some group of slabs can still go down to `top` for free.
- If the input is already non-decreasing, the top after each push is the new slab itself, and nothing is paid. If the input is falling, every slab after the first pays something.
- The best height for a group of slabs that must share one height is a **median** of their old heights. Every best plan is made of such groups, each at a median, with the groups' heights going up from the road to the temple.
- The heap grows by one level per slab and never shrinks: a fix pops one level and pushes one. At the end it has exactly `n` levels, one per slab, though not every level is a slab's final height.
- The running cost after each slab is the answer for the gali cut at that slab. So one pass also answers "what if the gali ended here?" for every prefix.

### Getting the plan, not just the cost

The heap can also give one best plan, with one more array. During the forward pass, write down the top of the heap after each slab: call it `top[i]`. Then walk backwards: the last slab gets `b[n-1] = top[n-1]`, and each earlier slab gets `b[i] = min(top[i], b[i + 1])`. On the first sample, the tops after each slab are `4 7 4 5 4`, so walking back gives `b = 4 4 4 4 4`, a plan of cost 7. This is a good follow-up answer in an interview, because it shows you know what the heap stands for.

### The other classic method, by hand

There is a second correct method that many people find easier to picture: **merge blocks**. Walk the slabs from the road. Each slab starts as its own block, sitting at its own height. Whenever a block sits lower than the block before it, the two must share a height, so merge them into one block sitting at the **median** of all their old heights (take the lower median when there are two). Keep merging backwards while the order is broken. At the end, every slab sits at its block's median.

On the first sample:

```text
4            blocks: [4]@4
7            blocks: [4]@4 [7]@7
2            [2]@2 is below [7]@7: merge -> [7 2]@2
             [7 2]@2 is below [4]@4: merge -> [4 7 2]@4
5            blocks: [4 7 2]@4 [5]@5
3            [3]@3 is below [5]@5: merge -> [5 3]@3
             [5 3]@3 is below [4 7 2]@4: merge -> [4 7 2 5 3]@4
cost:        |4-4| + |7-4| + |2-4| + |5-4| + |3-4| = 0 + 3 + 2 + 1 + 1 = 7
```

Same answer, 7. To make it fast, each block needs a way to find its median after merges, for example two heaps per block that are merged smaller-into-larger. That is more code than our three-line loop, which is why we teach the heap of levels first. But the blocks are a good way to **explain** the answer to someone else: the gali splits into stretches, each stretch is flattened to its median, and the stretches go up.

### Common mistakes

- Only raising, only lowering, or the cheaper of the two: `3 1 0` gives 4 or 5, not 3.
- Not pushing `x` back after paying: `6 5 3 1` gives 5, not 7.
- A min-heap instead of a max-heap: the top would be the **lowest** level, and the payment would be wrong.
- Comparing before pushing, and then forgetting to push when nothing is paid.
- A 32-bit `cost`: the saw-shaped galis pass `2^31`.
- The DP over all heights on the large tests: correct but far too slow.
- Paying `top - x` and then also pushing the popped `top` back: the heap then has too many high levels, and later slabs pay twice for the same group.
- Reading the slabs from the temple side by mistake: the condition becomes "non-increasing", and the answers change. Check the direction in the statement before you code.

### How the tests catch each mistake

Galis that rise with sharp bumps and dips need both raising and lowering, so "only raise", "only lower" and "the cheaper of the two" all fail on them. Falling galis make every slab join one big group, which is where a missing push-back shows: the cost comes out too low. Large galis with `10^5` different heights stop the DP over heights. And saw-shaped galis, `10^6` and 0 in turn, push the cost to about `5·10^10`, past a 32-bit `int`.

### Edge cases our tests check

A single slab; two slabs in the right order and in the wrong order; an already sorted gali (answer 0); a fully reversed gali; all slabs equal; one low slab at the end; one high slab at the start; heights 0 and `10^6` in the same gali; long flat runs at a few heights; and galis of `10^5` slabs. Many small galis in one file also check that the heap and the cost are reset between test cases, a bug that no single-gali test can catch.

### The same idea from the other end

You could also walk from the temple to the road. Then the heights must never go **up** in the walking direction, so the roles flip: keep a **min-heap**, and when the new slab is above the lowest level, pay the gap and replace that level by the new slab. Both walks give the same answer, because they solve the same problem. Trying the mirror version by hand on `3 1 0` (walked as `0 1 3`) is a good way to check that you understand why each step pays what it pays: `0`, then `1` above the lowest level 0, pay 1; then `3` above the lowest level, pay more. Work it through and you get 3 again.

### How to test your own version

Write the DP over heights first, even if you plan to submit the heap. Then generate many small random galis: lengths 1 to 8, heights 0 to 10, plus a few special shapes (sorted, reversed, all equal, one spike, one dip). Compare the two answers. A version that forgets the push-back fails on reversed galis almost at once; a version that only raises fails on a single dip at the start. If both agree on a few thousand cases, test the speed on `10^5` different heights, where the DP must take far too long and the heap must not.

### Interview follow-ups

- "The heights must go **strictly** up." Replace `a[i]` by `a[i] - i`, solve the non-decreasing problem, and the answer is the same: `b[i] < b[i + 1]` for whole numbers is the same as `b[i] - i ≤ b[i + 1] - (i + 1)`.
- "Make the gali non-**increasing** instead." Reverse the gali, or use a min-heap with the comparisons flipped.
- "Raising costs `p` per centimetre and lowering costs `q`." The cost of a pair is no longer just `high - low`, and the simple heap needs weights; the slope-trick idea still works, with each level pushed with a weight.
- "Print one best plan." Use the backwards walk above.
- "Print the cost after each new slab, as the gali is being built." The running `cost` after each slab is exactly that, so one pass prints all the answers.
- "Some slabs are carved and cannot move." Give such a slab a huge cost per centimetre; the simple unit-cost heap no longer applies, but the weighted version of slope trick does.
- "There is another classic method." Yes: **merge blocks**. Walk the slabs, keep a stack of groups, each with its median; when a new group's median is below the previous group's median, merge them. With a mergeable heap per group it is also `O(n log n)`. It is a good second answer, but the three-line heap loop is shorter.
- "What if the cost is the square `(a[i] - b[i])^2`?" The best height of a group is then its **average**, not its median, and the merge-blocks method works with averages.

**Reflection: when every pair in the wrong order must meet and the meeting point does not change the price, pay the gap at once and keep only how low each group can still go; a max-heap of those levels is a whole DP table in a few numbers, updated in `O(log n)` per slab.**
