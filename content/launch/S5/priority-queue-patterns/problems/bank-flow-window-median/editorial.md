## Problem

**Given the daily values `a[1..n]` and a window length `k`, print the median of every window of `k` consecutive days: the `((k + 1) / 2)`-th smallest value of the window, so the lower middle value when `k` is even.**

```text
Input              Output
1                  2 -3 2 1
7 4
6 -3 9 2 -8 5 1
```

The four windows are `6 -3 9 2`, `-3 9 2 -8`, `9 2 -8 5` and `2 -8 5 1`. Sorted, they are `-3 2 6 9`, `-8 -3 2 9`, `-8 2 5 9` and `-8 1 2 5`. With `k = 4`, the median is the 2nd smallest value: 2, -3, 2 and 1.

## Understand The Problem

Let's not jump to code. The running median from the lesson only ever **adds** values. A window also **removes** one value at every step, and that one change is what makes this problem hard. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, when a known pattern almost fits, say out loud what is different. Here: "the running median adds values, but my window also removes the oldest one, and a heap cannot remove from the middle." Naming the gap is half of the solution.

Let's break the statement into its **key parts**:

- There are `n` values in a row and a window of **`k` consecutive** values that slides by one.
- There are **`n − k + 1`** windows, from the one starting at day 1 to the one ending at day `n`.
- The median is the **`((k + 1) / 2)`-th smallest** value (integer division), counting equal values separately.
- For **even** `k` that is the **lower** of the two middle values; for odd `k` it is the middle value.
- Values can be **negative** and as large as `2 · 10^9` in size.
- `t` branches, each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def window_medians(a, k):
    # a: the daily values, a[0] is day 1
    # k: the window length, 1 <= k <= len(a)
    # return: the list of n - k + 1 lower medians, one per window, in order
    ...
```

We don't know the body yet. But we know it takes a list and a length and returns a list.

### Questions about the input

- How long can a window be? **Up to `n`**, and `n` can be `6 · 10^4`. So a window can hold tens of thousands of values.
- Can `k` be 1? **Yes**: every value is its own median.
- Can `k` equal `n`? **Yes**: one window, one median.
- Can values repeat? **Yes**, and equal values count separately: the median of `9 2 7 2 1` is 2, the 3rd smallest of `1 2 2 7 9`.

### Questions about the values

- Can they be negative? **Yes**, a day can lose money.
- How big? **Up to `2 · 10^9` in size.** They still fit a 32-bit `int`, whose limit is `2147483647`. But the **difference** of two values can be `4 · 10^9`, which does not. Any comparator that subtracts two values is a bug waiting to happen.

### Questions about the method

- May we sort each window? **Correct, but** `n − k + 1` sorts of `k` values each: for `n = 6 · 10^4` and `k = 3 · 10^4` that is about `3 · 10^4 · 3 · 10^4 · 15 ≈ 10^10` steps.
- Can we reuse the last window? **Yes**: the next window shares `k − 1` values with it. Only one value enters and one leaves.
- Which structure gives a median fast and takes a new value fast? **Two heaps**, from the lesson's running median.
- What is new? Removing the value that **leaves**. A heap can only remove its top.

### Questions about the halves

- How many values does the lower half hold? **`(k + 1) / 2`**, rounded down: 2 for `k = 4`, 2 for `k = 3`, 1 for `k = 1` and `k = 2`.
- Then the median is the **largest** value of the lower half. That is why the lower half lives in a **max-heap**: its top is exactly the answer.
- And the upper half, `k / 2` values, lives in a **min-heap**, so its smallest value is at hand when a value must move down into the lower half.

### Questions about the order of work

- Must the windows be handled in order? **Yes**, and that is a gift: window `s + 1` is window `s` with one value added at the right and one removed at the left. One pass from left to right, one day at a time, is enough.
- When a day leaves, is it always the **oldest** day in the window? **Yes.** So "dead" can be decided by comparing a day with the window start, with no other bookkeeping.
- Do branches share anything? **No.** Each branch starts with empty heaps, zero counts and `start = 0`.

### Questions about the output

- One line per branch with `n − k + 1` numbers. Every median is one of the window's values, so it fits the same type as the input.
- The output can hold `6 · 10^4` numbers of up to 11 characters, so build the line in one string and print it once.

> **Note:** Questions are short but important; if one answer changes, the solution changes. If the median for even `k` were the average of the two middle values, we would need both of them and a half could appear; the lower median keeps everything in integers.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few small examples first.

```text
k = 1, values 3 -1 3 0             ->  3 -1 3 0
```

**Why this example?** It is the easiest case. Every window is one day, so every median is the value itself. Our method must not break when a window holds a single value.

```text
k = 5, values 9 2 7 2 1            ->  2
```

**Why this example?** One window, `k = n`. Sorted it is `1 2 2 7 9`, and the 3rd smallest is 2. The two 2s count as two values. A method that removes duplicates would say 7.

```text
k = 2, values 5 5 1 5 5 1          ->  5 1 1 5 1
```

**Why this example?** Equal values leave while equal values stay. The window `5 5` has median 5; when the first 5 leaves and 1 enters, the median is 1. If our "remove the leaving value" step removed the **wrong** 5, the one that stays, the next windows would go wrong. This is why we will give every value its **day** as an identity.

```text
k = 2, values 2000000000 -2000000000  ->  -2000000000
```

**Why this example?** The values are as far apart as allowed. In Java, a comparator written as `(a, b) -> (int) (a - b)` computes `4 · 10^9`, which wraps around to a negative `int`, and the heap puts the values in the wrong order.

We will use the first sample for the hand run: it has an even `k`, negative values, and a median that moves up and down.

Some observations:

- The median splits a window into a **lower half** and an **upper half**: the median is the largest value of the lower half, if the lower half has `(k + 1) / 2` values.
- When the window slides, **one value enters** and **one value leaves**. The halves change only near those two values and near the median.
- The lesson's running median keeps the lower half in a **max-heap** and the upper half in a **min-heap**, with sizes equal or the lower one bigger by 1. Its top is the median.
- The only missing operation is **delete a given value**. Heaps cannot do that directly.

### Brute force

Let's start from index 0, as a careful person would on paper: for each window, copy it, sort it, and take the value at position `(k + 1) / 2 − 1`.

```python
for s in range(n - k + 1):
    w = sorted(a[s:s + k])
    out.append(w[(k + 1) // 2 - 1])
```

On the first sample:

```text
window  days    values          sorted          median (2nd)
1       1..4    6 -3 9 2        -3 2 6 9         2
2       2..5    -3 9 2 -8       -8 -3 2 9       -3
3       3..6    9 2 -8 5        -8 2 5 9         2
4       4..7    2 -8 5 1        -8 1 2 5         1
```

The output `2 -3 2 1` matches. This is our `solutions/brute.py`. Its cost is `O(n · k log k)`. On our anti test with `n = 6 · 10^4` and `k = 3 · 10^4` that is about `10^10` steps, and a C++ version runs out of time.

A slightly better idea keeps the window as a **sorted list** and inserts the new value and removes the old one with binary search. That makes each step `O(k)` because of the shifting: `O(n · k)` in total, about `10^9` moves on our anti tests. Better, but still not safe. And it does not teach the heap pattern this chapter is about.

Let's see the sorted-list idea on the same sample for one step. The first window as a sorted list is `-3 2 6 9`. Day 1 (6) leaves: find 6 by binary search and remove it, `-3 2 9`; day 5 (-8) enters: find its place and insert it, `-8 -3 2 9`. The median is the 2nd entry, -3. Every step is right, but each insert or remove shifts up to `k` entries of the list, and the list can be 30000 entries long.

Let's look at the **complexity boxes**:

- `O(n log n)`: a few heap operations per day.
- `O(n log k)`: the same, if the heaps never grow beyond the window.
- `O(n · k)`: a sorted list with shifting.
- `O(n · k log k)`: what we have.

> **Note:** Don't decide yet which observation will help; look at all of them. The useful one here is the strange-sounding "the only missing operation is delete", because the fix for it is a pattern of its own.

### Optimal

Let's start from the running median of the lesson and see exactly where it breaks.

Two heaps: `lo`, a max-heap with the lower half, and `hi`, a min-heap with the upper half. Every value of `lo` is at most every value of `hi`. Sizes: `|lo| = |hi|` or `|lo| = |hi| + 1`. Then the top of `lo` is the lower median. Adding a value: put it in `lo` if it is smaller than the top of `lo`, else in `hi`; then move one top across if the sizes are off by more than allowed.

Now the window slides. The value of day `j` must **leave**. It sits somewhere inside `lo` or inside `hi`, usually not at a top.

**Wrong turn #1: search the heap and delete.** We could scan the heap array for the value and remove it, then fix the heap. Scanning is `O(k)` per step, the same as the sorted list. Some languages offer `remove(x)` on a heap; Java's `PriorityQueue.remove(Object)` exists, but it is also `O(k)` inside. **But this is too slow!** For `k = 3 · 10^4` it brings us back to `10^9` steps. The lesson: **a heap is fast only at its top; any operation in the middle costs a scan.**

So we use the lesson's **lazy deletion**: do **not** remove the leaving value. Leave it where it is, and remember that it is **dead**. When a dead value comes to the top of its heap, pop it and throw it away. Until then it does no harm, as long as we never **read** a dead top.

Three details make lazy deletion work here.

**Detail 1: how do we know a value is dead?** Store pairs `(value, day)` instead of bare values. The window always holds the days `start..i`, where `start` is the first day still inside. A pair is dead exactly when its `day < start`. No hash map is needed: one comparison tells us. And because two pairs never share a day, the pairs are all **different**, so a pair order `(value, then day)` is a total order, and "the leaving value" means one specific pair, not "some 5". That solves the `5 5 1 5 5 1` problem.

**Detail 2: the sizes.** The balance rule must count **live** values, not heap sizes. A heap may hold many dead pairs. So we keep two counters, `lo_size` and `hi_size`, the number of live pairs in each heap, and balance by them. When the pair of day `j` leaves, we lower the counter of **its** side by one.

**Detail 3: which side is the leaving pair on?** We never looked. But we know the order: every live pair in `lo` is smaller than every live pair in `hi`. So the leaving pair is in `lo` **if and only if** it is `≤` the top of `lo` (after we pop dead pairs from that top). One comparison tells us its side.

**Wrong turn #2: balance by heap sizes.** It is tempting to keep the familiar `len(lo) > len(hi) + 1` test. Run it on the first sample: on day 5, after the pair of day 1 has left, `hi` still holds the dead pair `(6, day 1)`. Its size says 2, but it has only 1 live value. The size test sees nothing to fix, no value moves, and the top of `lo` is no longer the median. **But this is a wrong answer!** Dead pairs take up space but not a place in the order. The lesson: **with lazy deletion, every count you use for a decision must count live items only.**

Here is that wrong turn in a few lines, from day 5 of the first sample, counting heap sizes instead of live values:

```text
after day 5 step 2:  lo [2, -3, -8]  (size 3)   hi [6†, 9]  (size 2)
by sizes: 3 > 2 + 1 is false, and 3 < 2 is false: no move
read top(lo) = 2                       but the true median is -3
```

The dead `6†` made `hi` look bigger than it is, so the balance step did nothing, and the median came out as 2. The live counts say `lo` has 3 live values and `hi` has 1, so one value must move: the `2`, which gives the true median -3.

**Wrong turn #3: read a top without cleaning it.** Before every comparison with a top, before moving a top to the other heap, and before reading the median, pop the dead pairs from that top. If we skip one of these places, a dead value can be printed as a median or moved across as if it were alive. The rule is simple: **never look at a top you have not cleaned.**

Here is the whole step for day `i`, value `x`:

1. Clean the top of `lo`. If `lo` has live values and `(x, i)` is smaller than its top, push into `lo` and add 1 to `lo_size`; else push into `hi` and add 1 to `hi_size`.
2. If a day leaves (`i ≥ k`): let `j = i − k`. Clean the top of `lo`. If `lo_size > 0` and `(a[j], j) ≤ top of lo`, subtract 1 from `lo_size`; else from `hi_size`. Set `start = j + 1`.
3. Balance by the counters: while `lo_size > hi_size + 1`, clean `lo`, move its top to `hi`; while `lo_size < hi_size`, clean `hi`, move its top to `lo`.
4. If a full window is ready (`i ≥ k − 1`): clean `lo`, and its top is the median.

### Why the side test is exact

Let's make the test "the leaving pair is in `lo` iff it is `≤` the top of `lo`" fully careful. Two facts hold before the test: every **live** pair of `lo` is smaller than every **live** pair of `hi` (the order invariant), and the top of `lo` is live (we just cleaned it). The leaving pair `(a[j], j)` is live too: its day is `j = start`, not yet before the start.

- If it is in `lo`, it is at most the largest live pair of `lo`, which is the top: so it is `≤` the top.
- If it is in `hi`, it is larger than every live pair of `lo`, the top included: so it is `>` the top.

The two cases give different answers, so the test always tells them apart. And if `lo` has no live pair at all, the leaving pair must be in `hi`, which is why the test starts with `lo_size > 0`.

Why does the order invariant hold after every step? A new pair goes to `lo` only if it is smaller than the top of `lo`, so it is smaller than all of `hi` too; otherwise it goes to `hi` and is larger than all of `lo`. Moving a top across keeps the order too: the largest of `lo` becomes the smallest of `hi`, or the reverse. Dead pairs never matter, because they are never compared once they are dead.

Why is the median right? After step 3, the live pairs are split: `lo` has `⌈k/2⌉` of them, `hi` has `⌊k/2⌋`, and every live pair of `lo` is below every live pair of `hi`. So the largest live pair of `lo` is the `⌈k/2⌉`-th smallest of the window, which is exactly the `((k + 1) / 2)`-th smallest. The dead pairs do not change this: they are ignored by the counts, and they are popped before any top is read.

A **recap**:

1. Pairs `(value, day)`, so every item is unique and has an age.
2. A max-heap `lo` and a min-heap `hi`, with **live** counters.
3. Leaving pair: decide its side with one comparison, lower that counter, move `start`.
4. Clean a top before every use of it.

Here is the pseudocode:

```text
lo = empty max-heap of (value, day), hi = empty min-heap
lo_size = hi_size = 0, start = 0
for i = 0 .. n - 1, x = a[i]:
    clean(lo)
    if lo_size > 0 and (x, i) < top(lo): push (x, i) into lo; lo_size += 1
    else:                                 push (x, i) into hi; hi_size += 1
    if i >= k:
        j = i - k; clean(lo)
        if lo_size > 0 and (a[j], j) <= top(lo): lo_size -= 1
        else:                                     hi_size -= 1
        start = j + 1
    while lo_size > hi_size + 1: clean(lo); move top(lo) to hi; lo_size -= 1; hi_size += 1
    while lo_size < hi_size:     clean(hi); move top(hi) to lo; hi_size -= 1; lo_size += 1
    if i >= k - 1: clean(lo); output top(lo).value
clean(h): while h is not empty and top(h).day < start: pop h
```

Let's run it by hand on the first sample, `6 -3 9 2 -8 5 1`, `k = 4`. Days are numbered from 1 here; a dead pair is shown with a `†`. The heaps are listed from the top: `lo` from its largest, `hi` from its smallest.

```text
day 1  x 6:  lo empty -> hi; balance: move 6 to lo
             lo [6]              hi []                 live 1, 0
day 2  x -3: -3 < 6 -> lo; balance: move 6 to hi
             lo [-3]             hi [6]                live 1, 1
day 3  x 9:  9 > -3 -> hi; balance: move 6 to lo
             lo [6, -3]          hi [9]                live 2, 1
day 4  x 2:  2 < 6 -> lo; balance: move 6 to hi
             lo [2, -3]          hi [6, 9]             live 2, 2   median 2
day 5  x -8: -8 < 2 -> lo (live 3, 2)
             day 1 (6) leaves: 6 > top 2, so it was in hi: live 3, 1
             balance: move 2 to hi
             lo [-3, -8]         hi [2, 6†, 9]         live 2, 2   median -3
day 6  x 5:  5 > -3 -> hi (live 2, 3)
             day 2 (-3) leaves: -3 <= top -3, so it was in lo: live 1, 3
             balance: move 2 to lo
             lo [2, -3†, -8]     hi [5, 6†, 9]         live 2, 2   median 2
day 7  x 1:  1 < 2 -> lo (live 3, 2)
             day 3 (9) leaves: 9 > top 2, so it was in hi: live 3, 1
             balance: move 2 to hi
             lo [1, -3†, -8]     hi [2, 5, 6†, 9†]     live 2, 2   median 1
```

The medians are `2 -3 2 1`, as expected. Look at the live counts in the last column: after every full window they are `2, 2`, because `k = 4` is even and the lower half holds exactly `(4 + 1) / 2 = 2` values. Every day the balance step moved one value, either the `6` or the `2`: the values near the middle are the ones that travel between the halves, while the far ones, like `-8` and `9`, stay put. Look at the dead pairs: `6†` sat in `hi` from day 5 on, and `9†` from day 7, but neither was ever at a top when we read one, so they did no harm. At day 6, `-3†` was below the top `2` of `lo`, also harmless. If the run went on, they would be popped the first time they reached a top.

Notice the step at day 6: the leaving pair `(-3, day 2)` was itself the top of `lo` at that moment, so the comparison `(-3, 2) ≤ (-3, 2)` was an equality. That is why the test is `≤` and not `<`.

Let's also check the duplicates example, `5 5 1 5 5 1` with `k = 2`, only at the tricky step. After day 2, `lo = [(5, 1)]`, `hi = [(5, 2)]`: the two 5s are different pairs. On day 3, `x = 1` goes to `lo`; then day 1 leaves. Its pair `(5, 1)` is compared with the top of `lo`, which is `(5, 1)` itself, so it is counted out of `lo`, not out of `hi`. The live `5` of day 2 stays in `hi`, as it should. The median of `5 1` is then read from `lo` after balancing: 1. Without the day in the pair, "a 5 leaves" could not tell the two apart.

**Remaining problem #1: the comparator.** In Java, write comparators with `Long.compare` (or `Integer.compare`), first on the value and then on the day. `(p, q) -> (int) (p[0] - q[0])` overflows for values `2 · 10^9` apart. In C++, `pair<long long, int>` compares correctly by itself.

Let's see the comparator trap with real numbers. Take the pairs with values `2000000000` and `-2000000000`. Their difference is `4000000000`. Cast to a 32-bit `int`, it becomes `-294967296`, a **negative** number. So the comparator says the bigger value is the smaller one. In the min-heap `hi`, `2000000000` can then sit above `-2000000000`, and in `lo` the reverse; the halves are no longer ordered, and the medians come out wrong. Our second sample's third branch is built for exactly this, and the Java solution with a subtracting comparator fails it.

**Remaining problem #2: the window start.** `start` must move **after** we decide the side of the leaving pair, because that decision cleans the top of `lo` with the old `start`, when the leaving pair is still alive.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do we store **`(value, day)`** pairs, not bare values? Yes.
- Are `lo_size` and `hi_size` counts of **live** values, used for every balance decision? Yes.
- Is the side of the leaving pair decided by **`≤ top of lo`**, after cleaning `lo`? Yes.
- Do we **clean a top** before every comparison, every move and every read? Yes.
- Does the balance keep `lo_size` equal to `hi_size` or one more, so the median is the top of `lo`? Yes.
- Are comparators written **without subtraction**? Yes.
- In Python, `lo` stores `(-value, -day)` so that `heapq`, a min-heap, behaves as a max-heap of `(value, day)`. Negating both fields keeps the pair order exact.
- In Java, `lo` and `hi` get comparators built from one `cmp` function with `Long.compare`, and `lo` simply reverses its arguments. Writing the order once and reusing it in both heaps removes a whole class of copy-paste mistakes.
- C and JavaScript carry a small hand-written heap with a "before" function for `(value, day)` pairs.

[[code-tabs]]

> **Note:** A good way to learn this pattern is to trace it by hand once with the dead pairs marked, as in our table, and then once more a few days later without looking. If you can say at each step which pairs are dead and why no dead pair is ever read, the pattern is yours.

> **Note:** See how much of the code is cleaning. The idea is short, "leave it and forget it", but its safety rests on one rule: never look at a top you have not cleaned. Write that rule down before you write the code.

## Testing / Reflection

Let's watch the code on the first sample. Each day that leaves only changes a counter; each median is read from a clean top of `lo`.

[[visual:window-median-dry-run]]

### What is the time complexity?

Every day pushes one pair. Every pair is popped at most once as dead and moved across at most a few times; the balance step moves at most one pair per day in each direction on average. Each heap operation costs `O(log n)`, because a heap can hold up to `n` pairs, dead ones included. The time complexity is `O(n log n)` per branch. For `n = 6 · 10^4` that is about a million heap steps, against about `10^10` for sorting every window. In numbers per day: one push, at most two moves, a few cleaning pops that are paid for once per pair, and one read. Each of those is at most about 16 levels of a heap with `6 · 10^4` entries.

### How many dead pairs can there be?

Each day creates exactly one pair, and each pair dies exactly once. A dead pair is popped at most once. So over the whole run there are at most `n` pops of dead pairs, no matter how they are spread out: some steps pop many, most pop none. This is **amortised** cost: the total is what counts, not one step. The balance moves are also bounded: each day changes the live counts by at most 2 (one in, one out), so each day needs at most 2 moves to restore the balance.

### What is the space complexity?

The heaps can hold every pair at once, if dead pairs never reach a top: `O(n)`. With the input and the output, `O(n)` in total. If memory were tight, you could rebuild a heap from its live pairs whenever its dead pairs outnumber the live ones; that keeps the size `O(k)` and the time `O(n log k)`.

### A second route: one sorted structure

In C++, a `multiset<pair<long long, int>>` holds the window sorted, supports real deletion of any pair in `O(log k)`, and an iterator can point at the median. When a pair enters or leaves, the iterator moves by at most one step left or right, depending on which side the change happened. This is correct and also `O(n log k)`. It is a good tool when the language has it. Java's `TreeMap` with counts can do the same, and Python has no built-in sorted structure, which is one reason the two-heap method is worth learning: it needs nothing but a heap.

### Interesting observations

- **Lazy deletion turns "delete anything" into "delete the top".** We pay for it in memory and in a cleaning rule, and we gain the heap's speed back.
- **Two heaps find any fixed rank, not only the median.** If `lo` is kept at exactly `r` live values, its top is the `r`-th smallest of the window. The median is just the rank `(k + 1) / 2`. The same code answers "the 10th smallest flow of every 30-day window" with one changed number.
- **The day is the identity.** Attaching the index to the value made every item unique, made "is it dead?" a single comparison, and made the leaving item's side a single comparison too. In this problem no hash map is needed at all.
- **Counts are the truth; heap sizes are not.** With lazy deletion, a heap's size counts the dead. Decisions must use live counts.
- **The order of the halves is never broken by dead values**, because dead values are never compared with anything once they are dead: they are only ever popped.
- The S3 problem with a book of trades found a median with removals using ordered sets. Here the removals come in a fixed order, oldest first, which is exactly what lets plain heaps with lazy deletion do the same job. Knowing **why** the cheaper tool works is as useful as knowing the tool.
- **A total order makes ties disappear.** Pairs `(value, day)` are all different, so `≤` and `<` mean exactly what we want, even when many values are equal.

Let's also look at an odd window to see the other kind of balance. With `k = 3` on the same values, `6 -3 9 2 -8 5 1`, the windows are `6 -3 9`, `-3 9 2`, `9 2 -8`, `2 -8 5` and `-8 5 1`, and their medians are `6 2 2 2 1`. Now `lo` holds 2 live values and `hi` holds 1 after every full window, and the top of `lo` is the true middle value. The same code handles both cases, because the balance rule `lo_size = hi_size` or `hi_size + 1` puts the extra value in `lo` exactly when `k` is odd.

### Common mistakes

- **Balancing by heap sizes.** Dead pairs make the halves drift. Our `wrong-raw-sizes` solution fails on almost every test.
- **The upper median for even `k`.** The statement asks for the lower one; the top of `lo` with `lo` the larger half gives it.
- **Subtracting comparators.** Values up to `2 · 10^9` in size make differences of `4 · 10^9`. Our `wide` tests catch it.
- **Bare values without days.** Removing "a 5" cannot tell which 5; the leaving pair's side or identity can be wrong when values repeat. Our `dup` tests use only three different values. A count per value in a hash map is another fix, but the day number is simpler.
- **Reading a dirty top.** A dead value can be printed as a median or moved across.
- **Moving `start` too early.** The leaving pair must still be alive when we decide its side. If `start` moves first, the cleaning step can pop the leaving pair itself from the top of `lo`, and then the side test compares it with the wrong top.
- **Sorting every window.** Correct, but our anti tests make it far too slow.
- **Not resetting between branches.** Heaps, counters and `start` all belong to one branch; a leftover dead pair from the last branch can have a day number that looks alive.
- **Forgetting the `lo_size > 0` guard.** On the first day, or when every pair in `lo` is dead, there is no live top to compare with; reading `lo`'s top then compares with a dead value or with nothing at all.

### How the tests were built

Small random branches were checked against the sorting brute force. Special shapes target each mistake: `wide` (values near `±2 · 10^9`, for subtracting comparators), `dup` (three different values, for identity mistakes), `up` and `down` (every new value lands on one side, so the balance step works every day), and `zigzag` (big and small values alternate, so the halves swap often). The anti tests have windows of `10^4` to `3 · 10^4` days.

Each anti test was also run against the wrong solutions: the size-balanced one fails almost at once, the upper-median one fails on every even `k`, the subtracting comparator fails on the `wide` files, and sorting every window runs out of time on the long windows.

### Edge cases our tests check

One day, `k = 1`, `k = n`, a window of two days, all values equal, rising and falling values, equal values leaving while equal values stay, alternating signs, the leaving value equal to the median, zeros with a single negative, the extreme values `±2 · 10^9`, and up to `3000` branches in one file.

### Interview follow-ups

- "Print the average of the two middle values for even `k`." Read the top of `hi` too (after cleaning it) and print `(top(lo) + top(hi)) / 2`, with care for halves and for the sum, which can reach `4 · 10^9`.
- "Instead of the median, print the cost to make every value in the window equal, with one unit per step." The best target is the median, and the cost is `med · |lo| − sum(lo) + sum(hi) − med · |hi|`; keep the sums of the **live** values of each heap next to the counts.
- "Several windows of different lengths at once." Run one pair of heaps per window length; each pass is independent.
- "What if `k` changes from query to query?" Then each query is a fresh pass, `O(n log n)` each; offline tricks exist, but say first that the simple pass already answers one `k` fast.
- "The values arrive as a stream and you do not know `n`." Nothing changes: the method never looks ahead, it only needs the value that enters and the value that leaves, which is `k` days old. Keep the last `k` values in a queue to know which one leaves.
- "Use a balanced tree instead." In C++, a `multiset` with an iterator to the median can do the same with real deletions; it is a fine answer, and comparing it with lazy heaps shows you understand both.
- "The window is defined by time, not by count: all readings in the last `w` minutes." Then several values can leave at once; the same live counters and cleaning rule work, with "dead" meaning "older than the window start".

**Reflection links a new idea to an old one: the lesson's two-heap median handles values that arrive; lazy deletion with `(value, day)` pairs and live counters lets the same two heaps handle values that leave, so the median slides along with the window.**
