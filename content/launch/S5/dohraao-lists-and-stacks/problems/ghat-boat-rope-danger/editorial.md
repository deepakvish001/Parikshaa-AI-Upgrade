## Problem

**For every day `d`, find the first later day `j` whose level is more than `c` above day `d`'s level (`a[j] > a[d] + c`), and print `j − d`, or `-1` if there is none. `n` is up to 120000, so the whole thing must be about `O(n log n)`.**

```text
Input          Output
6 2            3 1 3 -1 1 -1
3 1 4 6 2 7
```

Day 1 (level 3) needs a level above 5: day 4 (level 6), 3 days later. Day 2 (level 1) needs above 3: day 3. Day 3 (level 4) needs above 6: day 4 has exactly 6, which is safe, so the answer is day 6. Day 4 (level 6) needs above 8: never. Day 5 (level 2) needs above 4: day 6. Day 6 has no later day.

## Understand The Problem

This is a revision problem, so before any code let's name the tools. The story has two signals.

The first signal is **"the first later day when the level is above …"**. That is the lesson's "the next bigger" row: a **monotonic stack**. With `c = 0` this is exactly the classic "next greater element": for each day, the first later day that is strictly higher.

The second signal is the **slack `c`**. The day we want is not the next day higher than day `d`, but the next day higher than `a[d] + c`, a bar **above** day `d`'s own level. The classic stack loop pops every day that is not higher than day `d` and then reads the top. That top is the next day higher than `a[d]`, which may still be below `a[d] + c`. So one pop-and-read is not enough. We will keep the stack exactly as in the classic loop, and then **search inside it**. Because the levels on the stack are sorted, that search is a **binary search**.

> **Note:** Two tools from two different chapters, joined: the monotonic stack from this module, and binary search from the searching module. The stack gives a short sorted list of candidates; the binary search picks the right one in `O(log n)`.

Let's break the statement into its **key parts**:

- We need one answer **per day**, `n` answers in all.
- Only **later** days count: `j > d`.
- Danger is **strictly more** than `c` above: `a[j] > a[d] + c`. Equal to `a[d] + c` is safe.
- The answer is the **number of days**, `j − d`, not the day itself.
- No danger day in the record: **`-1`**.

Before any logic, let's write the shape of the function:

```cpp
vector<int> daysToDanger(a, c) {
    // st: a stack of days, built from the right like the classic next-greater loop
    // for d from n - 1 down to 0:
    //     binary search st for the day closest to the top with a[day] > a[d] + c
    //     ans[d] = that day - d, or -1
    //     pop days not higher than a[d], push d
    // return ans
}
```

### Questions about the input

- Can `c` be 0? **Yes.** Then it is the plain next-greater question.
- Can levels repeat? **Yes.** A later day with the same level is not higher.
- Can `c` be bigger than every rise in the record? **Yes.** Then every answer is `-1`.
- How big is `n`? **Up to 120000.** Levels and `c` are **up to 200000**.

### Questions about the output

- One line? **Yes**, `n` numbers separated by spaces.
- The smallest possible answer? **1**, the very next day. `0` is never an answer.
- The last day? **Always `-1`**: there is no later day.

> **Note:** "How many days later" and "which day" differ by `d`. Using 0-based indexes in the code is fine, because a difference of two indexes is the same in both numberings.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
c = 2: 3 1 4 6 2 7   ->  3 1 3 -1 1 -1
```

**Why this example?** It is the first sample. Day 3 (level 4, bar 6) meets day 4 with level **exactly 6**, which is safe, and its answer is day 6. Day 1 (bar 5) skips day 3 (level 4), which is higher than day 1 but not above its bar. So the answer is not simply "the next higher day".

```text
c = 0: 5 5 4 5 6   ->  4 3 1 1 -1
```

**Why this example?** It is the second sample, with no slack. Day 1 and day 2 both have level 5, and the later 5 on day 4 is **not** higher, so both wait for day 5. Day 3 (level 4) is saved by day 4. With `c = 0` this is the classic next-greater question.

```text
c = 2: 1 2 4   ->  2 -1 -1
```

**Why this example?** Day 2 (level 2, bar 4) never sees a level above 4, so its answer is `-1`. But day 1 (bar 3) needs day 3, level 4. A program that throws away day 3 while it works on day 2's high bar has lost the answer for day 1. This tiny case breaks the most tempting shortcut.

Some observations:

- If `d < k < j` and `a[k] ≥ a[j]`, then day `j` can **never** be the answer for day `d`. If `a[j]` is above the bar, so is `a[k]`, and `k` comes first. So for every `d`, only the days that are **higher than everything between `d` and them** can ever be answers.
- Those days, starting at `d + 1`, form a chain: `d + 1`, then the next day higher than it, then the next day higher than that, and so on. Each is strictly higher than the one before.
- The classic monotonic stack, built from the right, holds exactly this chain after it pushes day `d + 1`.
- Along the chain the levels go strictly **up**. So "is the level above the bar?" is false for a first part of the chain and true for the rest. That is a perfect shape for binary search.

### Brute force

The direct idea: from every day `d`, walk forward until a day is above the bar.

```python
for d in range(n):
    w = -1
    for j in range(d + 1, n):
        if a[j] > a[d] + c:
            w = j - d
            break
    ans.append(w)
```

It is correct, and it is our judge for testing. But when the river falls for weeks, most bars are never reached, and every walk runs to the end of the record. That is `n²/2`, about `7 · 10^9` steps for 120000 days. Far too slow.

### Optimal

We combine the two tools in one right-to-left pass.

**The stack.** Go through the days from right to left. Keep a stack `st` of days. Before we handle day `d`, the stack holds the chain that starts at day `d + 1`: `d + 1` on top, below it the next day higher than `d + 1`, and so on down to the bottom. So the levels **strictly fall** from the bottom to the top.

After answering day `d`, we update the stack the classic way: pop every day whose level is **not higher** than `a[d]`, then push `d`. Now the stack is the chain that starts at `d`: those popped days can never be the next higher day of `d` or of anything to its left, because `d` is at least as high and comes first.

**The search.** To answer day `d`, let `bar = a[d] + c`. Look at the stack before pushing `d`. Its levels, from the bottom `st[0]` to the top, strictly fall. So "level > bar" is true for `st[0], st[1], …, st[p]` and false above that, for some `p` (or for no entry at all). The answer is `st[p]`: the chain day closest to the top that is above the bar. We find `p` with a binary search.

```python
for d in range(n - 1, -1, -1):
    limit = a[d] + c
    lo, hi, best = 0, len(st) - 1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[st[mid]] > limit:
            best = mid
            lo = mid + 1
        else:
            hi = mid - 1
    ans[d] = st[best] - d if best >= 0 else -1
    while st and a[st[-1]] <= a[d]:
        st.pop()
    st.append(d)
```

Why is the stack, after the pops and the push, the chain that starts at `d`? Before the update it is the chain of `d + 1`, by the same argument one step later. The chain of `d` starts with `d` and then continues with the next day higher than `a[d]`. Every chain day of `d + 1` that is not higher than `a[d]` is skipped by that rule, and those are exactly the days at the top that we pop, because the chain rises as we go down. The first chain day that is higher than `a[d]` is the next higher day of `d`, and from there the two chains are the same. So pop, then push `d`, and the invariant holds again.

Notice the direction of the binary search. We want the **last** index (nearest the top) where the test is true, so on a true test we save `mid` and move `lo` up.

Why is the answer on the chain? Let `j` be the true answer for day `d`: the first day after `d` above the bar. Every day strictly between `d` and `j` is at or below the bar. Walk the chain from `d + 1`. If a chain day `k` is before `j`, its level is at or below the bar, so it is lower than `a[j]`. Then the next day higher than `k` comes no later than `j`, because `j` itself is higher. So the chain never jumps over `j`: it moves forward step by step and must land on `j` exactly. And every chain day before `j` is at or below the bar, so `j` is the chain day nearest the top that is above it.

> **Note:** The proof uses only one fact: a day that has a higher-or-equal day before it can never be "the first day above a bar". That is the same fact that makes the classic next-greater stack correct. The slack `c` changes only which chain day we pick.

Now let's hand run the first sample, `c = 2`, levels `3 1 4 6 2 7` on days 1 to 6. We list the stack bottom first, as days with their levels in brackets:

```text
day  level  bar  stack before (bottom..top)        search                         answer  stack after
6    7      9    []                                 nothing                        -1      [6(7)]
5    2      4    [6(7)]                             7 > 4: day 6                    1      [6(7), 5(2)]
4    6      8    [6(7), 5(2)]                       7 > 8? no: none                -1      [6(7), 4(6)]
3    4      6    [6(7), 4(6)]                       7 > 6 yes, 6 > 6 no: day 6      3      [6(7), 4(6), 3(4)]
2    1      3    [6(7), 4(6), 3(4)]                 all above 3: top, day 3         1      [6(7), 4(6), 3(4), 2(1)]
1    3      5    [6(7), 4(6), 3(4), 2(1)]           7, 6 above; 4 not: day 4        3      [6(7), 4(6), 3(4), 1(3)]
```

Read the row for day 4: the stack was `6(7), 5(2)`, and day 4 pops day 5 (level 2 is not higher than 6) but keeps day 6. The row for day 3 shows the binary search at work: the top day, 4, has level exactly 6, which is not above the bar, so the search moves down to day 6. And in the row for day 1, the classic loop alone would answer day 3 (the next higher day), but day 3's level 4 is not above the bar 5, and the search finds day 4.

The answers, in day order, are `3 1 3 -1 1 -1`.

Let's slow down on one binary search, the one for day 1. The stack is `[6(7), 4(6), 3(4), 2(1)]`, so `lo = 0` and `hi = 3`, and the bar is 5. First `mid = 1`, day 4 with level 6: above 5, so `best = 1` and `lo = 2`. Then `mid = 2`, day 3 with level 4: not above, so `hi = 1`. Now `lo > hi` and the loop stops with `best = 1`: day 4, and the answer is `4 − 1 = 3`. Two probes instead of a walk over the chain.

Now the second sample, `c = 0`, levels `5 5 4 5 6`:

```text
day  level  bar  stack before            search            answer  stack after
5    6      6    []                       nothing           -1      [5(6)]
4    5      5    [5(6)]                   6 > 5: day 5       1      [5(6), 4(5)]
3    4      4    [5(6), 4(5)]             top 5 > 4: day 4   1      [5(6), 4(5), 3(4)]
2    5      5    [5(6), 4(5), 3(4)]       6 yes, 5 no: day 5 3      [5(6), 2(5)]
1    5      5    [5(6), 2(5)]             6 yes, 5 no: day 5 4      [5(6), 1(5)]
```

With `c = 0` the answer is always the top after the pops, so the search finds what the classic loop would. Look at day 2: it pops day 3 (level 4) and **also day 4 (level 5)**, because an equal level is not higher. That is the `<=` in the pop loop.

Finally the third example, `c = 2`, levels `1 2 4`, side by side with the shortcut that pops down to the bar:

```text
day  bar  correct stack before  correct answer   shortcut stack before  shortcut pops   shortcut answer
3    6    []                    -1               []                     nothing         -1
2    4    [3(4)]                -1 (4 is not >4) [3(4)]                 pops 3 (4<=4)   -1
1    3    [3(4), 2(2)]          day 3: 2         [2(2)]                 pops 2 (2<=3)   -1
```

Both programs agree on day 2, but the shortcut has already thrown day 3 away. When day 1 asks with its lower bar, day 3 is gone. The correct stack popped nothing at day 2, because day 3 is higher than day 2's **level**, and that is the only thing the pops look at.

> **Note:** The pop condition `a[top] <= a[d]` and the search test `a[day] > bar` are two different comparisons with two different jobs. The first keeps the chain strictly rising; the second applies the statement's "more than `c`". Mixing them up is the source of most wrong answers here.

Several other plans come to mind.

**A sparse table of maxima.** Build a table that gives the maximum of any range in `O(1)`, then binary search for the first `j` with `max(a[d+1..j]) > bar`. That is also `O(n log n)`, and correct. But it needs `n log n` memory and more code. The stack keeps only the useful days.

**A heap, left to right.** Walk from the left and keep every day still waiting for its danger day in a min-heap keyed by its bar. When day `j` arrives, pop every waiting day whose bar is below `a[j]`: `j` is their answer. Also `O(n log n)`, and a nice idea, but heaps are not part of this module, and the stack solution needs no extra structure.

**The classic loop with the bar.** This is the tempting shortcut: pop while `a[top] <= a[d] + c`, then the top is the answer. It works for `c = 0`, and it fails for `c > 0`, as the third example shows. It is wrong turn 2 below.

Now the wrong turns. Each one is a mistake learners really make.

**Wrong turn 1: walking forward from every day.** This is the brute force, in C++. It is correct and passes all small tests. On our anti test the river falls for a long time, almost every answer is `-1`, and each walk goes to the end: about `7 · 10^9` steps, three times the time limit. **Lesson: "the first later day that …" asked for every day is a monotonic-stack signal. A walk per day is `O(n²)` when the answer is far or missing.**

**Wrong turn 2: popping down to the bar.** Someone writes the classic loop with the bar inside it: `while a[top] <= a[d] + c: pop`. For `c = 0` that is right. For `c > 0` it pops days that are not above **this** day's bar but are the answer for an earlier day with a lower bar. In the third example, day 2 pops day 3, and day 1 then prints `-1` instead of 2. **Lesson: the stack must not depend on `c`. Pop by the level, search by the bar.**

**Wrong turn 3: `>=` instead of `>`.** Someone treats a level of exactly `a[d] + c` as danger. In the first sample, day 3 then gets 1 (day 4, level 6) instead of 3. **Lesson: "more than `c` above" is `>`. Test a rise of exactly `c`.**

**Wrong turn 4: the farthest candidate.** Someone checks only the bottom of the stack, the highest day of the chain, because "if any day is above the bar, the bottom one is". That is true, but the bottom is the **farthest** such day, not the first. In the first sample, day 1 gets 5 (day 6) instead of 3. **Lesson: on the chain, nearer the top means earlier. We want the last true index, not the first.**

**Wrong turn 5: walking the chain instead of searching it.** Someone builds the right stack, then walks it from the top until a level is above the bar. That is correct, and on most tests it is fast. But when the river rises a little every day and `c` is large, the chain holds almost every later day, and each walk passes thousands of them. On our anti test that is billions of steps, several times the time limit in Java. **Lesson: when a list is sorted and you need "the first one that passes a test", use binary search, even if the list came from a stack.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we go from the **right** (`d` from `n − 1` down to `0`)? Yes.
- Do we search **before** pushing `d`, so that the stack is the chain of `d + 1`? Yes.
- Is the search test `a[st[mid]] > a[d] + c`, strict? Yes.
- Does a true test move `lo` up, so we get the index **nearest the top**? Yes.
- Is the pop test `a[top] <= a[d]`, without `c`? Yes.
- Is the answer `st[best] − d`, and `-1` when `best` stays `-1`? Yes.
- In Java, is the stack an `int` array with a `top` index? Yes, no boxing.
- Is `a[d] + c` computed without overflow? Levels and `c` are at most 200000, so the bar fits in an `int`; the references use 64 bits anyway, which costs nothing.
- In C++, is `mid` computed as `(lo + hi) / 2` on `int`s that are small? Yes, both are below 120000. In a general binary search, `lo + (hi − lo) / 2` is the safer habit.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Each day makes two frames: the answer found by the binary search, and the stack after the pops and the push.

[[visual:ghat-rope-dry-run]]

### What is the time complexity?

Each day is pushed once and popped at most once, so all the pop loops together cost `O(n)`. Each day also does one binary search on a stack of at most `n` days: `O(log n)`. The time complexity is `O(n log n)`. The brute force is `O(n²)`, and the chain walk is `O(n²)` in the worst case too.

### What is the space complexity?

The stack and the answers: `O(n)`.

### Interesting observations

- The stack after pushing day `d` is the chain of "next higher days" starting at `d`. It is the same stack the classic next-greater loop builds; we only read more of it.
- With `c = 0` the binary search always lands on the top of the stack after the pops, so the code turns into the classic loop. The slack is what makes the search necessary.
- The answer for a day can be **far** down the chain even when the chain is long. That is why a walk is slow and a binary search is not: the work per day depends on `log` of the chain length, not on the answer.
- Larger `c` never makes an answer earlier. If day `j` is above `a[d] + c`, it is above `a[d] + c'` for every smaller `c'`. So for a fixed day, the answer only moves later (or to `-1`) as `c` grows.
- The last day always prints `-1`, and a day that is the highest of everything after it also prints `-1` for every `c`.
- The stack can be long, up to `n` days when the river rises every day, and it can be short, one day when it falls every day. The binary search does not care: it costs `log` of whatever length the stack has. The amortized pops and the logarithmic search are two different kinds of cost in one loop, and the total adds them: `O(n)` for the pops plus `O(n log n)` for the searches.

### How to test it yourself

Use the brute force as a judge and compare on many small random cases: up to 30 days, levels from a few values so that equal levels and rises of exactly `c` are common, and `c` from 0 to a few units. Add the third example by hand, and a few cases where `c` is larger than any rise, so that every answer is `-1`. For speed, try two big shapes: a river that falls for the whole record (all `-1`, the bad case for walking forward) and a river that rises by 1 a day with a large `c` (the bad case for walking the chain).

### Common mistakes

- Walking forward from every day.
- Putting `c` into the pop loop.
- `>=` instead of `>` against the bar.
- Taking the bottom of the stack, or the first true index, instead of the one nearest the top.
- Searching after pushing `d`, so day `d` is its own candidate.
- Walking the chain instead of binary searching it.
- Printing the day number `j` instead of `j − d`.

### Edge cases our tests check

One day (`-1`); `c = 0` with repeated levels; a rise of exactly `c`; a falling river where every answer is `-1`; a river rising by 1 a day with `c` of half the record and of the whole range; levels from only a few values; the third example, where a high bar must not destroy a candidate for an earlier day; and 120000 days in several shapes.

### Interview follow-ups

- "Answer only some days, given as queries." Sort the queries by day from right to left, and answer each when the pass reaches it. The same stack and search work.
- "The bar is a fixed height `h` for each query, not `a[d] + c`." Then a query `(d, h)` is answered by the same binary search on the chain of `d + 1`. The bar does not need to be above `a[d]`: the proof never used that.
- "Find the first later day that is **lower** than `a[d] − c`." Flip every comparison: the chain becomes the next lower days, and the levels on it fall.
- "Answer for the previous days instead of the later ones." Run the same pass from left to right.
- "Each boat has its own slack `c[d]`." Nothing changes except the bar, `a[d] + c[d]`. The stack never looked at `c`, so it is the same stack.
- "Levels arrive one per day, and the boatmen want the answer as soon as it is known." Then you cannot go from the right. Keep the waiting days in a heap by their bar, as in the heap plan above.

**Reflection: when a question asks for "the first later item above a bar", and the bar differs from the item's own value, build the classic next-greater stack and binary search inside it. The stack keeps only the items that can ever be first, in sorted order, so the search is `O(log n)` and the whole pass is `O(n log n)`.**
