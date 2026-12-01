## Problem

**Meera's free slots and Kabir's free slots are two clean lists of half-open intervals `[l, r)`. Print every slot of at least 1 minute when both are free, in time order: first the count, then the slots.**

```text
Input          Output
2              5
3 3            5 10
0 10           15 20
15 25          22 25
30 40          30 33
5 20           38 40
22 33          0
38 50
1 1
0 5
5 9
```

On the first Sunday every pair of slots that overlaps gives one common slot, and there are 5 of them. On the second Sunday Meera is free during `[0, 5)` and Kabir during `[5, 9)`. They only touch at minute 5, so there is no common time: the answer is `0`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the useful questions are about the lists: "are they sorted?", "can two slots of one person overlap?", and "is a slot that only touches another one a common slot?". The statement answers all three, and each answer removes work or adds a rule.

Let's break the statement into its **key parts**:

- There are **two lists**: Meera's slots `a` and Kabir's slots `b`.
- A slot is **`[l, r)`**: minute `l` is in, minute `r` is out.
- Each list is **clean**: sorted by time, and slots of one person never overlap or touch.
- A common slot is a time when **both** are free, and it must have **at least 1 minute**.
- We print the **count first**, then the slots **in time order**.
- If there is no common time, we print just **`0`**.

Before any logic, let's write the shape of the function we will fill in:

```python
def common_slots(a, b):
    # a: Meera's clean list of (l, r), in time order
    # b: Kabir's clean list of (l, r), in time order
    # return: the list of common slots (lo, hi), in time order
    ...
```

We don't know the inside yet. But we know it takes two lists and returns one list.

### Questions about the input

- Can a list be empty? **No**, both have at least 1 slot.
- Are the lists sorted? **Yes**, each one in time order.
- Can two slots of one person overlap or touch? **No**, there is always a gap.
- Can a slot of Meera be equal to a slot of Kabir? **Yes.**
- How big are the numbers? **Up to `10^9`.**
- How many slots? **Up to `4 · 10^4` in all lists together.**

### Questions about the output

- Can the answer be empty? **Yes**, then we print `0`.
- Can two common slots touch each other? **No.** We will see why below; it means we never need to join our answers.
- How many common slots can there be? **At most `n + m - 1`**, because each step of our method below uses up one slot.

> **Note:** "Clean" is a gift from the problem. A clean list is already merged and sorted, so we do not need to sort or merge anything. When a problem gives you extra order, ask yourself how to use it, because it usually means a faster method exists.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a: 0 10          b: 0 10          ->  1 slot: 0 10
```

**Why this example?** It is the simplest case with an answer: the same slot in both lists. The common part is the slot itself.

```text
a: 10 20 | 30 40          b: 0 100          ->  2 slots: 10 20, 30 40
```

**Why this example?** One long slot of Kabir meets **two** slots of Meera. It warns us that a slot can be used more than once, so we must not throw it away too early.

```text
a: 0 5          b: 5 9          ->  0
```

**Why this example?** The two slots only touch. Their "common part" would be `[5, 5)`, which has no minutes. This is the case where a wrong sign prints a slot that does not exist.

We will use the first sample for the hand run: it has five overlaps, slots that are used twice, and a touching case in the second Sunday.

Some observations:

- The common part of two slots `[a1, a2)` and `[b1, b2)` is `[max(a1, b1), min(a2, b2))`. It is a real slot only when `max(a1, b1) < min(a2, b2)`.
- With half-open slots, the test is **strict**: `lo < hi`. With `lo == hi` the slots only touch.
- Every common slot is the common part of exactly **one** slot of Meera and **one** slot of Kabir, because inside one list the slots are separated by gaps.

### Brute force

Let's start from index 0 and do the obvious thing: compare every slot of Meera with every slot of Kabir.

```text
a[0] = 0 10   with b[0] = 5 20:   lo = max(0, 5) = 5,   hi = min(10, 20) = 10  -> 5 10
a[0] = 0 10   with b[1] = 22 33:  lo = 22, hi = 10                          -> none
a[0] = 0 10   with b[2] = 38 50:  lo = 38, hi = 10                          -> none
a[1] = 15 25  with b[0] = 5 20:   lo = 15, hi = 20                          -> 15 20
a[1] = 15 25  with b[1] = 22 33:  lo = 22, hi = 25                          -> 22 25
a[1] = 15 25  with b[2] = 38 50:  lo = 38, hi = 25                          -> none
a[2] = 30 40  with b[0] = 5 20:   lo = 30, hi = 20                          -> none
a[2] = 30 40  with b[1] = 22 33:  lo = 30, hi = 33                          -> 30 33
a[2] = 30 40  with b[2] = 38 50:  lo = 38, hi = 40                          -> 38 40
```

Five common slots, the same as the expected output. Then we sort them by `lo` (here they come out sorted already, but not always).

```python
res = []
for (l1, r1) in a:
    for (l2, r2) in b:
        lo, hi = max(l1, l2), min(r1, r2)
        if lo < hi:
            res.append((lo, hi))
res.sort()
```

It is correct. But it does `n · m` comparisons. With `n = m = 2 · 10^4` that is `4 · 10^8` comparisons, and most of them are hopeless pairs like `a[0]` with `b[2]`, which are far apart in time. Too slow, and wasteful.

Look at the table once more and count. Out of 9 comparisons, only 5 found anything, and the 4 empty ones all had one slot finishing before the other began. On a real day with thousands of slots, almost every pair is like that: Meera's morning slot has nothing to do with Kabir's evening slot. A fast method must avoid even looking at such pairs.

What are the faster boxes we could aim for?

- `O(n log n)`: **sorting**. But the lists are already sorted.
- `O(n + m)`: **one pass**, or **two pointers** that each walk one list once.

Since both lists are sorted, two pointers is the natural guess. Let's see if it works.

### Optimal

Look at the table of the brute force again. Most rows are "none", and they are none for an easy reason: one slot ended long before the other one started. Can we skip those pairs without looking at them?

Put a pointer `i` on Meera's list and a pointer `j` on Kabir's list. At each step we look only at the pair `a[i]`, `b[j]`:

1. Compute `lo = max(a[i].l, b[j].l)` and `hi = min(a[i].r, b[j].r)`. If `lo < hi`, that is a common slot: add it.
2. Now **move past the slot that ends first**. If `a[i].r < b[j].r`, move `i`; otherwise move `j`.

Why is step 2 safe? Say Meera's slot ends first, at `a[i].r`. Every later slot of Kabir starts after `b[j].r` (Kabir's list is clean), and `b[j].r ≥ a[i].r`. So no later slot of Kabir can meet `a[i]`, which is over by then. The slot `a[i]` has nothing more to give, and we can drop it. The slot `b[j]` that ends later might still meet Meera's next slot, so we keep it.

This is exactly the trap from the second example: Kabir's long slot `0 100` must **stay** while Meera's slots `10 20` and `30 40` pass through it.

Let's run it by hand from index 0 on the first Sunday:

```text
i  j   a[i]    b[j]    lo  hi   common?     ends first   move
0  0   0 10    5 20    5   10   5 10        a (10 < 20)  i = 1
1  0   15 25   5 20    15  20   15 20       b (25 > 20)  j = 1
1  1   15 25   22 33   22  25   22 25       a (25 < 33)  i = 2
2  1   30 40   22 33   30  33   30 33       b (40 > 33)  j = 2
2  2   30 40   38 50   38  40   38 40       a (40 < 50)  i = 3, stop
```

Five steps, five common slots. And on the second Sunday:

```text
i  j   a[i]    b[j]    lo  hi   common?     ends first   move
0  0   0 5     5 9     5   5    no (5 = 5)  a (5 < 9)    i = 1, stop
```

`lo = hi = 5`: the slots only touch, so there is no slot to print. The answer is `0`.

```python
def common_slots(a, b):
    i = j = 0
    res = []
    while i < len(a) and j < len(b):
        lo = max(a[i][0], b[j][0])
        hi = min(a[i][1], b[j][1])
        if lo < hi:
            res.append((lo, hi))
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return res
```

> **Note:** Every step moves one pointer forward by one. So the loop runs at most `n + m - 1` times, and each run does a constant amount of work. The method is `O(n + m)`, the best we can hope for, because we must at least read every slot.

What about a **tie**, when both slots end at the same minute? Then the code moves `j` (the `else` branch). Is that safe? Both slots are over at the same moment, so neither can meet anything later. Dropping either one is fine; the next step will compare the other one with a new slot, find no overlap (the new slot starts after the gap), and drop it too. The answer does not change.

Let's also convince ourselves that the method **never misses** a common slot. Take any pair `a[x]`, `b[y]` that really overlaps. At some moment one of the pointers reaches its slot first; say `i` reaches `x` while `j` is still at some `j ≤ y`. Every slot `b[j]`, `b[j+1]`, ..., `b[y-1]` before `b[y]` ends before `b[y]` starts, so it ends before `a[x]` is over (because `a[x]` overlaps `b[y]`). So each of those slots of Kabir ends first and is dropped, one by one, while `i` waits on `x`. Then `j` arrives at `y` with `i` still on `x`, and the pair is compared. The same argument works with the roles swapped. So every overlapping pair is compared exactly once, and no pair is compared twice because a pointer never moves back.

This kind of argument, "the pointer waits while the other one catches up", is the heart of every two-pointer proof. It is worth saying it once in your own words; after that, two-pointer methods stop feeling like magic.

Why do the answers come out **in time order**, without a sort? Each common slot lies inside `a[i]` and inside `b[j]`. As the pointers only move forward, the pairs we look at move forward in time, and so do their common parts. And they never touch each other: two consecutive answers would need a slot to end at minute `x` and another slot to start at minute `x` in the same list, which a clean list does not allow.

Now let's look at some wrong turns, because each one is a mistake learners really make.

**Wrong turn 1: `lo <= hi` instead of `lo < hi`.** On the second Sunday it prints `1` and then `5 5`. That slot has no minutes in it; nobody can play during it. **Lesson: with half-open intervals, "touching" means "no common time", and the test is strict.**

**Wrong turn 2: move both pointers after every step.** It looks tidy: "we used this pair, go to the next pair". On the example `a: 10 20 | 30 40`, `b: 0 100` it compares `10 20` with `0 100`, then moves both and stops, because Kabir's list has no second slot. It prints only `10 20`, and `30 40` is lost. **Lesson: a slot can take part in many common slots; drop only the slot that can't meet anything more.**

**Wrong turn 3: move the slot that starts first.** It sounds similar to "ends first", but it is a different rule. On the first Sunday, at the first step `a[0] = 0 10` starts before `b[0] = 5 20`, so this rule moves `i`, which happens to be right. At the second step `a[1] = 15 25` and `b[0] = 5 20`: Kabir's slot starts first, the rule moves `j`, fine. But take `a: 0 100`, `b: 10 20 | 30 40`. Meera's slot starts first, so the rule drops `0 100` after the first comparison and never sees `30 40`. **Lesson: the end decides whether a slot is used up, not the start.**

**Wrong turn 4: merge the two lists into one sorted list and look for overlaps.** That finds times when **at least one** person is free, which is the union, not the common time. **Lesson: say in words what you want, "both free" or "someone free", before choosing the tool.**

Let's recap what we found:

1. Common part of two slots: `[max(l), min(r))`, real only if `lo < hi`.
2. Two pointers, one per list; after each comparison drop the slot that ends first.
3. `O(n + m)` steps, answers already in time order, no sort and no merge needed.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop stop when **either** list is used up? **Yes**: `i < n and j < m`.
- Is the test strict, `lo < hi`? **Yes.**
- Do we move exactly **one** pointer per step, the one whose slot ends first? **Yes.**
- Do we print the count first, then the slots? **Yes**, and a lone `0` when there are none.
- Are the values safe in a 32-bit `int`? **Yes**, they are at most `10^9`, but `long long` costs nothing.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one comparison of the slot under `i` with the slot under `j`, and the frames after a real overlap show the common slot being kept.

[[visual:badminton-dry-run]]

### What is the time complexity?

Each step moves one pointer, so there are at most `n + m - 1` steps of constant work. The time complexity is `O(n + m)` per Sunday, and `O(S)` over the whole input, where `S ≤ 4 · 10^4` is the total number of slots.

### What is the space complexity?

Apart from the answer list, only two pointers: `O(1)` extra space. The answer itself has at most `n + m - 1` slots.

### Interesting observations

- The brute force compared all pairs. The two-pointer method compares only pairs that are **neighbours in time**, and the order of the lists guarantees that no other pair can overlap.
- The rule "drop the one that ends first" is the same rule you used to merge two sorted arrays: drop the smaller head. Here the "value" of a slot is its end.
- The answer of an intersection of two clean lists is again a clean list. So you can intersect three or more lists by intersecting them two at a time.
- If the lists were not clean (overlapping slots inside one list), you would first merge each list, as in `mess-stove-total-minutes`, and then run the same two pointers.

### Common mistakes

- `lo <= hi`: prints empty slots like `5 5` when two slots only touch.
- Moving both pointers: a long slot is used only once.
- Moving the slot that starts first: a long early slot is dropped too soon.
- Sorting the answers or joining them: not needed, and joining could even glue slots that should stay apart in other versions of the problem.
- Forgetting to print `0` when there is no common slot.

### Edge cases our tests check

Slots that only touch at one minute; one long slot that meets many short slots (for each person); two equal lists; lists where every slot of Kabir sits in a gap of Meera (answer `0`); single slots at the very ends of the range, `[0, 3)` and `[999999999, 10^9)`; and lists with `2 · 10^4` slots each.

> **Note:** When you test two-pointer code, always try a case where one item must stay for several steps (a long slot) and a case where both items end together (a tie). Those two cases break most wrong versions.

### Interview follow-ups

- "There are `k` people, not 2." Intersect the lists one by one: `common(common(a, b), c)` and so on. Each step is linear in the sizes.
- "Print only the longest common slot." Keep the best `hi - lo` while you walk; the lists don't need to be stored.
- "Their lists are not clean." Merge each list first (sort plus one pass), then intersect.
- "Find the times when at least one of them is free." That is the union: merge the two lists together, as in `mess-stove-total-minutes`.
- "Both must be free for at least `d` minutes in a row." Keep only common slots with `hi - lo ≥ d`. The walk is the same; only the filter changes.
- Related problems in this chapter: `mess-stove-total-minutes` (merge one list), `teachers-common-free-gaps` (free time common to many people) and `warden-fewest-rounds` (choose moments that hit every slot).

**Reflection links a new idea to an old one: intersecting two clean lists is the merge step of merge sort in a new coat; the pointer whose slot ends first moves, just like the pointer with the smaller head.**
