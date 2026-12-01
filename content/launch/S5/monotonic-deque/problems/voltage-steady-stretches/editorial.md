## Problem

**Given `n` voltage readings `v[1..n]` and a limit `d`, count the stretches of consecutive readings `l..r` whose highest and lowest readings differ by at most `d`. There can be `10^5` readings, so the count can pass `5 · 10^9`.**

```text
Input                          Output
6 2                            10
230 232 231 234 233 228
```

The 6 single readings are steady. So are the pairs `230 232`, `232 231` and `234 233`, and the triple `230 232 231` (highest 232, lowest 230). Nothing else is: for example `231 234` differs by 3. In all, 10. The jump to 234 cuts the readings into a calm part before it and a part that starts at 234, and no steady stretch reaches across that cut.

## Understand The Problem

Let's not jump to code. Counting problems punish a fuzzy definition more than any other kind, because one stretch counted twice or missed once changes the answer.

> **Note:** In an interview, before counting anything, ask "what exactly is one item I count?" Here one item is a pair of positions `l ≤ r`. Two stretches with the same readings at different minutes are two items. A single reading is an item too.

Let's break the statement into its **key parts**:

- A stretch is **consecutive**: `l..r` with `l ≤ r`. We cannot skip a reading.
- A stretch is **steady** when `max − min ≤ d`. The limit is **inclusive**.
- A **single reading** has `max − min = 0`, so it is always steady.
- We print a **count**, and it can be huge.

Before any logic, let's write the shape of the function we will fill in:

```python
def count_steady(v, d):
    # v: the readings in time order
    # d: the largest allowed difference between the highest and the lowest reading
    # return: the number of pairs l <= r with max(v[l..r]) - min(v[l..r]) <= d
    ...
```

### Questions about the input

- How many readings? **From 1 to `10^5`.**
- What values? **0 to 1000 volts.** They repeat a lot.
- What is `d`? **0 to 1000.** With `d = 0`, a steady stretch has all readings equal; with `d = 1000`, every stretch is steady.

### Questions about the method

- May we check all stretches? There are `n(n + 1) / 2` of them, about **`5 · 10^9`** for `n = 10^5`. Too many to even list.
- May we sort the readings? **No.** Stretches are consecutive in time; sorting destroys them.
- Is there a pattern among the steady stretches? **Yes**, and it is the key to the problem. We find it in the examples.

### Questions about the output

- How big can the count get? When every stretch is steady, it is `n(n + 1) / 2 = 5000050000` for `n = 10^5`. That is **more than `2147483647`**, so the count needs a **64-bit integer** (`long long` in C++ and C, `long` in Java).
- Can the count be small? It is **at least `n`**, because every single reading counts.

## Coming Up With The Solution

Let's look at a few examples first.

```text
v = 5, d = 0
stretches: [5]           count 1
```

**Why this example?** The smallest input. It reminds us that a single reading counts even when `d = 0`.

```text
v = 7 7 7 7, d = 0
every stretch has all readings equal: 4 + 3 + 2 + 1 = 10
```

**Why this example?** Every stretch is steady. The count is `n(n + 1) / 2`. For `n = 10^5` this formula gives `5000050000`, which is why we need 64 bits.

```text
v = 1 4 1 4 1, d = 2
every pair differs by 3: only the 5 singles
v = 1 4 1 4 1, d = 3
every stretch is steady: 15
```

**Why this example?** The same readings, and changing `d` by one moves the answer from the smallest possible (`n`) to the largest possible (`n(n + 1) / 2`).

```text
v = 230 232 231 234 233 228, d = 2
ending at 230: [230]                                       1
ending at 232: [232], [230 232]                            2
ending at 231: [231], [232 231], [230 232 231]             3
ending at 234: [234]   ([231 234] differs by 3)            1
ending at 233: [233], [234 233]                            2
ending at 228: [228]                                       1
total 10
```

**Why this example?** It is the first sample, written **by right end**. Look at the steady stretches that end at one reading: they are always "the last few readings", a block that reaches back from the right end to some point and stops.

Let's write down what we notice:

- If a stretch is steady, every **shorter stretch inside it** is steady too: removing readings can only lower the max or raise the min.
- So for a fixed right end `r`, the steady stretches ending at `r` are exactly `left..r, left+1..r, ..., r..r` for some smallest `left`. There are **`r − left + 1`** of them.
- When `r` moves one step right, `left` **never moves back**. If `left..r+1` were steady for a smaller `left`, then `left..r` (inside it) would be steady too, which contradicts the choice of `left` for `r`.

Let's see the first fact on the sample. The triple `230 232 231` is steady (spread 2). Inside it are `230 232` (spread 2), `232 231` (spread 1), and the three singles (spread 0): all steady. Removing a reading can take away the max, and then the new max is lower; or take away the min, and then the new min is higher; either way the spread can only go **down**. The opposite direction is not true: adding a reading can push the spread up, which is exactly what the 234 does.

And the second fact, on the same sample. For `r = 2` (the reading 231) the smallest good left end is 0. For `r = 3` (the reading 234) it is 3. For `r = 4` it is still 3, and for `r = 5` it is 5. The left ends go `0, 0, 0, 3, 3, 5`: they never go back. If they did, say the smallest good left end for `r = 4` were 1, then the stretch `1..4` would be steady, and so would `1..3` inside it; but `1..3` is `232 231 234` with spread 3, shaky. That contradiction is the whole proof.

**Counting without listing.** These two facts let us count the steady stretches without ever looking at them one by one. We never build the list of `5 · 10^9` stretches; for each right end we only know where its block of good left ends starts, and the size of that block is a single subtraction. This move, "count a whole block at once instead of its members", is what makes counting problems fast, and it shows up again and again: in counting subarrays with a sum at most `S`, with at most `K` distinct values, or with all values in a range.

So the whole answer is a sum of `r − left + 1`, with `left` only moving forward. That is the **two pointers** pattern. What is missing is a fast way to know the max and the min of `left..r`.

### Brute force

From every start `l`, grow the stretch one reading at a time, keeping a running max and min. As soon as it becomes shaky, stop: every longer stretch from `l` contains it, so it is shaky too.

```python
def count_steady(v, d):
    total = 0
    for l in range(len(v)):
        hi = lo = v[l]
        for r in range(l, len(v)):
            hi = max(hi, v[r])
            lo = min(lo, v[r])
            if hi - lo > d:
                break
            total += 1
    return total
```

The `break` makes this fast on shaky data, but when most stretches are steady (a calm supply, or a large `d`) it still does about `n^2 / 2` steps: **`O(n^2)`**, about `5 · 10^9` for `n = 10^5`. Our anti tests are such calm supplies.

What could be faster? Let's go through the usual boxes:

- **Sorting**: not allowed, the order matters.
- **Binary search** on the left end for each `r`, with a sparse table that answers "max and min of `l..r`" in `O(1)`: works, `O(n log n)` time and memory for the table.
- **Two pointers** with a structure that gives the max and the min of the current stretch while it grows on the right and shrinks on the left: a **max-deque** and a **min-deque**, `O(n)`.

> **Note:** "If a stretch is good, every stretch inside it is good" is the signal for two pointers. Check it every time before you use two pointers. Here it holds because max and min only get "better" when the stretch shrinks. For a condition like "sum ≥ K" with negative numbers it fails, and two pointers fail with it.

**Wrong turn.** A natural idea: keep two plain variables, `hi` and `lo`, for the stretch `left..r`. When `r` grows, update them with the new reading. When `left` moves, we must remove `v[left]`. If `v[left]` was the max, what is the new max? One variable cannot tell; we would rescan the stretch. **Lesson: a max or min cannot be "un-added". When readings leave from the left, keep the candidates for the max (and for the min) in deques, so that the next one is ready.**

**A second wrong turn.** With deques in place, many learners count only **one** stretch per right end: "the longest steady stretch ending at `r` is `left..r`, so add 1". That counts the stretch `left..r` but not the shorter ones inside it, `left+1..r` and so on. On the first sample it prints 6 instead of 10. **Lesson: when the good set for `r` is a whole block of left ends, its size is the count, not 1.**

### Optimal

We keep two deques of **indices**, both covering the current stretch `left..r`:

- `hi`: values **fall** from front to back, so `v[hi.front]` is the max of `left..r`;
- `lo`: values **rise** from front to back, so `v[lo.front]` is the min of `left..r`.

For each new right end `r`:

1. **Push `r` into both deques.** In `hi`, first pop from the back every index whose value is `≤ v[r]`; in `lo`, every index whose value is `≥ v[r]`. Those older readings can never again be the max (or the min) while `r` is in the stretch, and `r` leaves later than they do.
2. **Shrink while shaky.** While `v[hi.front] − v[lo.front] > d`, move `left` one step to the right. After each step, if the front of `hi` is now `< left`, pop it; the same for `lo`.
3. **Count.** Add `r − left + 1`.

Why does step 2 always end? When `left = r`, both deques hold `r` at their front (every older index is `< left` and was popped), so the spread is 0 and the loop stops. So `left` never passes `r`, and the deques are never empty when we read them.

Why compare **indices** at the front, and not values? Because a deque keeps only the newest of several equal values. Suppose the readings are `5 5 3 0` and `d = 4`. In `hi`, the first 5 was popped by the second 5 (`5 ≤ 5`), so `hi` holds index 1, not index 0. When `left` moves past index 0, the reading that leaves is a 5, and it would be tempting to say "the max 5 leaves, pop the front of `hi`". But the 5 at the front is index 1, which is still inside. Comparing **the front index with `left`** is always right; comparing values is not.

Let's run the first sample, `d = 2`. Indices from 0. We write each deque front to back as `index(value)`.

```text
r  v[r]  hi after push         lo after push          shaky?               left  add  total
0  230   0(230)                0(230)                 no                   0     1    1
1  232   1(232)                0(230) 1(232)          232-230=2 no         0     2    3
2  231   1(232) 2(231)         0(230) 2(231)          232-230=2 no         0     3    6
3  234   3(234)                0(230) 2(231) 3(234)   234-230=4 yes
         left=1: lo front 0 < 1, pop  -> lo 2(231) 3(234)   234-231=3 yes
         left=2: nothing to pop                            234-231=3 yes
         left=3: lo front 2 < 3, pop  -> lo 3(234)          234-234=0 no  3     1    7
4  233   3(234) 4(233)         4(233)                 234-233=1 no         3     2    9
5  228   3(234) 4(233) 5(228)  5(228)                 234-228=6 yes
         left=4: hi front 3 < 4, pop  -> hi 4(233) 5(228)   233-228=5 yes
         left=5: hi front 4 < 5, pop  -> hi 5(228)          0 no          5     1    10
```

The total is 10, the expected answer. Look at `r = 3`: `left` moves three steps in one round, because the jump to 234 makes the stretch from 230, from 232 and from 231 all shaky. An `if` instead of `while` would move it only once, leave `left = 1`, and add 3 instead of 1.

Now the second sample, `230 230 231 230 230` with `d = 0`:

```text
r  v[r]  max  min  left  add  total
0  230   230  230  0     1    1
1  230   230  230  0     2    3
2  231   231  231  2     1    4     (231 - 230 > 0: left moves to 2)
3  230   231  230  ->3   1    5     (shaky with 231, left moves to 3)
4  230   230  230  3     2    7
```

The total is 7. With `d = 0` the steady stretches are the runs of equal readings, and each run of length `L` gives `L(L + 1) / 2` stretches: `3 + 1 + 3 = 7`.

One more hand run, because it shows the sudden jump at full strength. Take `v = 0 1 2 3 10 9 8 7` and `d = 3`.

```text
r  v[r]  stretch after shrinking   max  min  add  total
0  0     0..0                      0    0    1    1
1  1     0..1                      1    0    2    3
2  2     0..2                      2    0    3    6
3  3     0..3                      3    0    4    10
4  10    4..4  (left 0 -> 4)       10   10   1    11
5  9     4..5                      10   9    2    13
6  8     4..6                      10   8    3    16
7  7     4..7                      10   7    4    20
```

At `r = 4` the reading 10 makes every stretch that reaches back into `0 1 2 3` shaky, and `left` moves four steps in one round. During those four steps the min-deque pops its front every time (0, then 1, then 2, then 3), while the max-deque pops nothing: its front is already index 4. After that the climb down `10 9 8 7` stays within 3, so every new reading adds one more stretch than the one before. The answer is 20. With `if` instead of `while`, `left` would stop at 1, and the stretch `1 2 3 10` (spread 9) would be counted.

**Another way: binary search.** For a fixed `r`, the steady stretches ending at `r` are a block of left ends, so the smallest good `left` can also be found by **binary search**, if we can answer "max and min of `l..r`" fast. A **sparse table** does that in `O(1)` per question after `O(n log n)` preparation: it stores the max (and the min) of every block whose length is a power of two, and any range is covered by two overlapping blocks. Then each `r` costs `O(log n)`, and the whole count is `O(n log n)`. It is a good tool to know, and it even works when the left ends do not move in one direction. But here they do, so two pointers walk the same path without the search and without the table.

**Why is the answer right?** For each `r`, after step 2, `left` is the smallest index with `left..r` steady. It is not smaller, because `left` only moved when `left..r` (for the old `left`) was shaky, and any stretch that contains a shaky stretch is shaky. It is not larger than needed, because we stopped moving as soon as the stretch was steady. And every steady stretch ending at `r` starts somewhere in `left..r`, as shown above. So `r − left + 1` counts exactly the steady stretches ending at `r`, and summing over all `r` counts each steady stretch exactly once (by its right end).

**Why do the deques give the right max and min?** The same argument as in the lesson. An index popped at the back was older and not better than a newer index still in the stretch, so while it would be inside, the newer one is inside too and at least as good. An index popped at the front has left the stretch. So the front of `hi` is the max of `left..r`, and the front of `lo` is the min.

**How many steps?** `r` goes over `n` positions. `left` moves at most `n` times in total over the whole run, not per `r`. Every index is pushed into each deque once and popped at most once. So the total work is **`O(n)`**, even though one round of step 2 can be long.

Pseudocode:

```text
left = 0, total = 0
for r = 0 .. n - 1:
    while hi not empty and v[hi.back] <= v[r]: pop hi.back
    push r into hi
    while lo not empty and v[lo.back] >= v[r]: pop lo.back
    push r into lo
    while v[hi.front] - v[lo.front] > d:
        left = left + 1
        if hi.front < left: pop hi.front
        if lo.front < left: pop lo.front
    total = total + (r - left + 1)
return total
```

Inside the shrink loop each deque pops **at most one** index per step of `left`, because `left` moves by one and the deque indices are distinct. That is why an `if` is enough there, while the shrink itself is a `while`.

## Writing The Solution

Some sanity checks before we write:

- Is `total` a 64-bit integer? Yes. In JavaScript a `Number` is exact up to `2^53`, far above `5 · 10^9`.
- Does the shrink loop use `while`? Yes.
- Are the fronts popped by **index** (`front < left`), not by value? Yes.
- Is `r` pushed into **both** deques before the shrink loop? Yes. Otherwise the max or min of the stretch would miss the new reading.
- Is `left` moved **before** the front checks inside the loop? Yes: first `left++`, then "is the front now outside?".
- Do we add `r − left + 1` once per `r`, after the shrink loop? Yes.

The references use two **`int[]` deques with heads and tails**, `hi[hh .. ht − 1]` and `lo[lh .. lt − 1]`. Each index is pushed at most once into each, so arrays of size `n` are enough. The Python reference uses two `collections.deque` objects and reads the fronts as `hi[0]` and `lo[0]`. In Java, take care that the method returns `long` and that `total += r − left + 1` adds to a `long`: the right side is an `int`, which is fine, because one step adds at most `10^5`. Only the running total needs the wide type.

[[code-tabs]]

> **Note:** The values are small (at most 1000), so the difference `v[hi.front] − v[lo.front]` is small too. Only the count grows big. That is the usual shape of counting problems: the things you compare stay small, and the thing you add up does not.

## Testing / Reflection

Let's watch the first sample: for every right end, the fronts of the two deques, the left end, and the running total.

[[visual:steady-stretch-dry-run]]

### What is the time complexity?

The right end moves `n` times, the left end moves at most `n` times in all, and every index enters and leaves each deque at most once. So the time complexity is **`O(n)`**, a few hundred thousand simple steps for `n = 10^5`.

```text
method                         n = 10^5, calm supply
grow from every start          about 5 * 10^9 steps
binary search + sparse table   about 3.4 * 10^6 steps
two pointers + two deques      about 6 * 10^5 steps
```

### What is the space complexity?

`O(n)` for the readings and the two deques.

### Interesting observations

- The answer is a sum over right ends; we could also sum over left ends. Counting each stretch "by its right end" is what makes every stretch count once.
- The answer for `d` is never smaller than the answer for `d − 1`: a bigger limit only makes more stretches steady. With `d = 0` it counts runs of equal values; with `d = max − min` of the whole list it is `n(n + 1) / 2`.
- "Count stretches with spread **more than** `d`" is just `n(n + 1) / 2` minus our answer. Complementary counting often turns a hard condition into an easy one.
- "Count stretches with spread **exactly** `d`" is our answer for `d` minus our answer for `d − 1`. Two runs of the same function.
- The two deques do not talk to each other. Each one only answers "max (or min) of `left..r`". The two pointers decide where `left` is.
- In the shrink loop, at most one deque pops per step of `left`, and often neither does: when the leaving reading was neither the max nor the min, it was already popped at the back long ago.

### Common mistakes

- Keeping the count in a 32-bit `int`: with all readings steady the count is `5000050000`.
- `if` instead of `while` when shrinking: after a sudden jump, a shaky stretch is still counted.
- Popping a front because its **value** equals the leaving reading: the front may be a later reading with the same value.
- Adding 1 per right end instead of `r − left + 1`.
- Forgetting to push `r` into one of the two deques. The test then reads an old max or min and keeps a shaky stretch.
- Moving `left` back when the stretch becomes steady again: `left` must only go forward, or the run becomes `O(n^2)` and also counts stretches twice.
- Growing a stretch from every start: correct, but `O(n^2)` on a calm supply.

Two checks by formula are worth doing before any random testing, because they need no brute force at all:

- With `d = 1000` (or any `d` at least the spread of the whole list), the answer must be exactly `n(n + 1) / 2`. For `n = 10^5` that is `5000050000`. If your program prints a negative number or `705082704`, the count has wrapped around in 32 bits.
- With `d = 0`, the answer must be the sum of `L(L + 1) / 2` over the runs of equal readings. For `230 230 231 230 230` the runs have lengths 2, 1 and 2, so `3 + 1 + 3 = 7`, the second sample.

A third, rougher check: the answer is always between `n` and `n(n + 1) / 2`. A count outside that range means a bug in the counting line, not in the deques.

How sure can we be? A **stress test** with the brute force: thousands of random lists of up to 12 readings, values from 0 to 3 (many ties, so the pop-by-value bug shows) and `d` from 0 to 3, plus zigzags and slow climbs. The `if` bug, the pop-by-value bug and the count-one bug all appear within the first hundred tests.

### Edge cases our tests check

One reading; two different readings with `d = 0` and with `d = 1`; the largest `d` and reading; all equal readings with `d = 0` and `n = 10^5` (count `5000050000`); every stretch steady; only singles steady; a zigzag just inside and just outside `d`; a slow climb; one spike between two calm runs; a repeated high value followed by a drop; a sudden jump where `left` moves several steps at once; calm supplies of `10^5` readings, where growing from every start runs out of time.

### Interview follow-ups

- "Return the longest steady stretch instead of the count." Same loop, keep `max(r − left + 1)` instead of the sum. That is the lesson's calm-stretch problem.
- "Count stretches where max − min ≤ `d` **and** the length is at least `L`." For each `r`, the good left ends are `left..r − L + 1`; add `max(0, r − L + 1 − left + 1)`.
- "Many queries with different `d`." The count only grows with `d`. With few distinct `d` values, run the loop once per value; with many, sort the queries and think about what changes between neighbours, or use the "count for exactly `d`" trick above.
- "Readings arrive live, and after each one print the count so far." Our loop already works online: after processing `r`, `total` is the count of steady stretches inside `0..r`.
- "Use the ratio max / min ≤ 2 instead of the difference." The key property still holds (shrinking a stretch only improves both max and min), so the same two pointers and deques work with a different test.
- "The readings form a circle (the logger runs all day, and the last minute is next to the first)." Copy the list twice, run the same loop, and count only stretches of length at most `n` that end in the second copy; the deques do not change.
- "Count stretches whose **sum** is at most `S`, values non-negative." Also two pointers, but a running sum replaces the deques, because a sum can be un-added.

**Reflection links a new idea to an old one: the lesson's calm stretch kept the longest window with max − min ≤ d, and turning "longest" into "how many" costs only one change, adding r − left + 1 instead of taking a max, because every steady stretch ending at r starts inside that same longest window.**
