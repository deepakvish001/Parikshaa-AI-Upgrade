## Problem

**Day `i` is worth `a[i]` practice points. Pick exactly `k` days, never two days next to each other, with the largest total. Print that total.**

```text
Input          Output
1              17
6 3
3 7 9 6 1 4
```

The best plan practises on days 1, 3 and 5 (counting from 0): `7 + 6 + 4 = 17`. The best single day, day 2 with 9 points, is **not** in the best plan. Taking it would block days 1 and 3, and the best you can then do is `3 + 9 + 4 = 16`.

## Understand The Problem

Let's not jump to code. This problem looks like a simple "take the best days" question, and that is exactly why it is dangerous. The rule "no two days next to each other" makes every choice push away two neighbours, and a day that looks best on its own can cost more than it brings. If we understand **why** the obvious greedy fails, we will see what a correct greedy must be able to do: change its mind.

> **Note:** In an interview, when a greedy choice "blocks" its neighbours, always test the greedy on a three-day pattern like `3 4 3`: the middle is the biggest, but the two sides together beat it. If the greedy cannot handle that pattern, it needs an undo, or the problem needs a DP.

Let's break the statement into its **key parts**:

- The days are in a **line**, from day 0 to day `n - 1`. Day 0 and day `n - 1` are not neighbours.
- We pick **exactly `k`** days. Not "at most".
- No two picked days are **next to each other**: if day `i` is picked, days `i - 1` and `i + 1` are not.
- We print the **largest total** of the picked days' points.
- `k ≤ (n + 1) / 2`, so a valid plan always exists (for example days 0, 2, 4, ...).
- The total can reach `5·10^4 · 10^6 = 5·10^10`: **64-bit**.

Before any logic, let's write the shape of the function we will fill in:

```python
def best_points(a, k):
    # a[i]: the practice points of day i
    # k: how many days to pick, no two next to each other
    # return: the largest total of the picked days
    ...
```

We don't know the body yet. But we know it takes one season and returns one number.

### Questions about the input

- Are the points positive? **Yes**, from 1 to `10^6`. So more days never hurts... but we must pick **exactly** `k` anyway.
- Can `k` be `(n + 1) / 2`, the largest possible? **Yes.** Then the plan is almost forced, and the edges of the line matter a lot.
- Can `n` be 1? **Yes**, and then `k = 1`.
- Can days have equal points? **Yes.**

### Questions about the plans

- Is a plan with two picked days at distance 2 (like days 3 and 5) allowed? **Yes.** Only distance 1 is forbidden.
- Do the first and the last day count as neighbours? **No.** This is a line, not a circle.
- Do we print the days? **No.** Only the total.

### Questions about the size

- How many days? Up to `10^5` in a season, and `10^5` over all seasons.
- How large can `k` be? Up to `5·10^4`. So anything that does `n · k` work, about `5·10^9` steps, is too slow.

### Questions about "exactly `k`"

- If the points were allowed to be 0 or negative, would "exactly" matter? **Yes**, a lot: a plan with fewer days could be better, but it is not allowed. With positive points, as here, "exactly `k`" and "at most `k`" give the same answer, because adding a day never lowers the total when a free day exists.
- Is there always a free day to add while fewer than `k` are picked? **Not always in any order**, and that is a hint of trouble. With `1 5 1` and `k = 2`, the plan `{5}` has no free day left, although the plan `{1, 1}` exists. A good method must be able to move away from `{5}`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
days:  1 3 4 3 1      k = 2
take 4 first:  4 + 1 = 5
best:          3 + 3 = 6
```

**Why this example?** It is the smallest trap. The middle day, 4, is the best single day. But picking it blocks both 3s, and the only days left are the 1s. The two 3s together, `6`, beat `4 + 1 = 5`. A greedy that takes the best day and never looks back is wrong.

```text
days:  4 3 4 9 2      k = 3
only plan:  days 0, 2, 4  ->  4 + 4 + 2 = 10
```

**Why this example?** With `n = 5` and `k = 3`, the plan is forced: every other day, starting at day 0. The 9 on day 3 cannot be used at all. It shows that when `k` is large, the **edges** of the line decide what is possible, and a method that ignores the edges can even claim impossible plans.

```text
days:  5 5 5 5 5 5      k = 3     ->  15
```

**Why this example?** All days are equal, so any valid plan of 3 days gives 15. Ties must not confuse the code, and the answer does not depend on which days are chosen.

We will use the first sample for the hand run: it has a best single day that must be "undone", a step where the undo happens, and a day at the edge of the line.

Some observations:

- Picking a day blocks **two** neighbours (one at an edge). So the "price" of a day is not just its own points: it is its points minus what the blocked neighbours could have given.
- The best `k`-day plan does **not** always contain the best `(k - 1)`-day plan. In `1 3 4 3 1`, the best 1-day plan is `{4}`, but the best 2-day plan is `{3, 3}`, which does not contain the 4.
- But the best `k`-day plan is always **close** to the best `(k - 1)`-day plan. Going from `{4}` to `{3, 3}`: drop the 4, add both of its neighbours. One day out, two days in: one more day in total.

That last observation is the key to the fast solution. Let's keep it in mind.

Let's put a number on "the price of a day". If we pick day `i`, we gain `a[i]`, but we lose the chance to use `a[i - 1]` and `a[i + 1]`. The **net** effect of preferring `i` over its two neighbours is `a[i] - a[i - 1] - a[i + 1]`. In `1 3 4 3 1` that is `4 - 3 - 3 = -2` for the middle day: preferring it over both neighbours **loses** 2, as long as we have room for one more day. Of course we do not know in advance whether we will have room, and that is the whole difficulty: the price depends on `k` and on all the other choices. The undo tickets solve this by not deciding the price in advance. They put the option "neighbours instead of `i`" on the table, priced at `a[i - 1] + a[i + 1] - a[i]`, and let the heap compare it with every other option at every step.

### Brute force

The first correct idea is to try every set of `k` days with no two next to each other, and keep the best total. With `n` days there are a huge number of such sets (about `C(n - k + 1, k)`), so this only works for tiny seasons.

A much better correct idea is **dynamic programming**. Walk the days from left to right and remember, for each count `j` of days picked so far, the best total in two cases: today picked, or today not picked.

```python
best = [[NEG, NEG] for _ in range(k + 1)]   # [not picked today, picked today]
best[0][0] = 0
for x in a:
    nxt = [[NEG, NEG] for _ in range(k + 1)]
    for j in range(k + 1):
        nxt[j][0] = max(best[j][0], best[j][1])
        if j > 0:
            nxt[j][1] = best[j - 1][0] + x     # today picked: yesterday must not be
    best = nxt
answer = max(best[k])
```

It is correct, and our `brute.py` uses exactly this table. But it does `n · k` work: with `n = 10^5` and `k = 5·10^4` that is `5·10^9` steps, many seconds even in C++. The table is also the "slow idea" our anti tests are built to stop.

Let's fill the whole table by hand for the first sample, to see what it stores. Write `off[j]` for "the best total with `j` days picked among the days so far, and today not picked", and `on[j]` for the same with today picked. A dash means "impossible". After each day, the rows for `j = 0..3` are:

```text
day  points   off[0] off[1] off[2] off[3]   on[1] on[2] on[3]
0    3        0      -      -      -        3     -     -
1    7        0      3      -      -        7     -     -
2    9        0      7      -      -        9     12    -
3    6        0      9      12     -        6     13    -
4    1        0      9      13     -        1     10    13
5    4        0      9      13     13       4     13    17
```

The answer is the larger of `off[3]` and `on[3]` in the last row: 17. Read one cell to see the rule: `on[3]` after day 5 is `off[2]` after day 4 (13: two days among days 0..4, day 4 not picked, best is `7 + 6`) plus today's 4. Notice the dashes: after day 2, `off[2]` is impossible, because two days among days 0 and 1 would be neighbours. The table never needs to know **which** days are picked, only how many and whether today is one of them.

The lesson here is the size: one row per day, `k + 1` columns per row, `n · (k + 1)` cells in all.

A greedy cannot afford a table that big. It must make one decision per step and still end at the same answer as the table. That is what the undo tickets will buy us.

Let's also see the obvious **greedy** fail in code, because seeing it fail is the best way to understand what we need:

```python
order = sorted(range(n), key=lambda i: -a[i])
for i in order:
    if picked == k:
        break
    if blocked[i]:
        continue
    total += a[i]
    picked += 1
    block i - 1, i, i + 1
```

On `1 3 4 3 1` with `k = 2` it takes 4, blocks both 3s, and takes a 1: 5 instead of 6. Worse, with `k` near its largest it may not even find `k` days: on `1 5 1` with `k = 2` it takes the 5 and is stuck with one day. **Lesson: a greedy that blocks neighbours must be able to give a choice back, or it will make choices that look good alone and are bad together.**

### Optimal

Here is the idea that turns the failing greedy into a correct one. When we pick day `i`, we do two things:

1. Add `a[i]` to the total, as usual.
2. Replace the three days `left, i, right` in the line by **one joined day** worth `a[left] + a[right] - a[i]`.

What does picking the joined day mean later? Picking it adds `a[left] + a[right] - a[i]` to the total. Together with the `a[i]` we already added, the total now contains `a[left] + a[right]`. So picking the joined day means: **undo day `i`, and pick both of its neighbours instead.** The number of picked days goes from 1 to 2 in that stretch, exactly one more, as every step should.

So the joined day is an **undo ticket**: an option that the heap keeps next to the ordinary days, priced at exactly what the undo gains. The greedy takes the best option each time, ordinary or undo. It never needs to be told that undoing is a good idea; the heap shows it when the numbers say so.

Look at `1 3 4 3 1` with `k = 2` again:

```text
line:            1   3   4   3   1
step 1: take 4 (the best), total 4
        join 3, 4, 3 into one day worth 3 + 3 - 4 = 2
line:            1   [2]   1
step 2: take the joined day 2 (the best), total 4 + 2 = 6
        meaning: drop the 4, take both 3s
```

The answer is 6, the right one. The trap that killed the simple greedy is gone, because the greedy could change its mind.

Joined days can be joined again. After step 2 above, the joined day `[2]` would itself be joined with its neighbours, the two 1s, into a day worth `1 + 1 - 2 = 0`. Picking that would mean: drop both 3s, take the 4 and both 1s, which is 3 days with the total `1 + 4 + 1 = 6`. In general a joined day stands for a stretch of the line where picked and unpicked days alternate, and picking it **flips** the whole stretch: every picked day becomes unpicked and every unpicked day becomes picked, with one more picked day than before.

**What about the edges?** If day `i` is the first day of the line, it has no left neighbour. "Undo `i` and take both neighbours" is then impossible: there is only one neighbour, and taking it instead of `i` would not add a day. So the joined day must **not** be offered. We mark its value as "does not exist" (a huge negative number, `NONE`) and drop it from the line. The same happens at the right edge.

Now the data structures:

- A **doubly linked list** of the days still in play: `left[i]` and `right[i]` point to the neighbours. Joining three days into one is two splices: the middle day stays and its new neighbours are the old neighbours' neighbours.
- A **max-heap** of `(value, day)`. When a day's value changes or the day is removed, the old heap entry is not deleted; instead, when it reaches the top, we check `alive[i]` and whether its value is still `val[i]`, and throw it away if not. This is called **lazy deletion**.

Here is the loop:

```python
for _ in range(k):
    while not alive[heap[0][1]] or -heap[0][0] != val[heap[0][1]]:
        heapq.heappop(heap)
    top, i = heapq.heappop(heap)
    total += val[i]
    l, r = left[i], right[i]
    lv = val[l] if l >= 0 else NONE
    rv = val[r] if r < n else NONE
    newval = lv + rv - val[i] if lv > NONE and rv > NONE else NONE
    val[i] = newval
    # remove l and r from the list, so i's new neighbours are their neighbours
    # if newval exists, push (newval, i); otherwise drop i from the list too
```

Let's run it by hand on the first sample, `3 7 9 6 1 4` with `k = 3`. The list shows each day still in play as `day:value`, and a star marks a joined day.

```text
start:   0:3  1:7  2:9  3:6  4:1  5:4                      total 0

step 1:  best is day 2 (9)                                  total 9
         join days 1, 2, 3 -> day 2 worth 7 + 6 - 9 = 4
         list: 0:3  2:4*  4:1  5:4

step 2:  best is 4 (day 2, the joined day; day 5 ties)      total 13
         that means: drop the 9, take 7 and 6
         join days 0, 2, 4 -> day 2 worth 3 + 1 - 4 = 0
         list: 2:0*  5:4

step 3:  best is day 5 (4)                                  total 17
         day 5 is at the right edge: no joined day
         list: (empty)
```

The total is 17, and the days behind it are 1, 3 and 5: `7 + 6 + 4`. Step 2 is the important one. The heap offered two options worth 4: the ordinary day 5, and the joined day 2, which means "drop 9, take 7 and 6". Both add 4. Our tie rule takes day 2 first, but either order ends at 17, because the other option is still there in the next step.

It helps to watch the linked list itself, not only the values. After each step, these are the days still in the line and their links (`-1` and `6` mean "no neighbour"):

```text
after step 1:  0 <-> 2 <-> 4 <-> 5        left[2] = 0, right[2] = 4
after step 2:  2 <-> 5                    left[2] = -1, right[2] = 5
after step 3:  (empty)
```

In step 1, days 1 and 3 leave the line, and day 2 now points straight to days 0 and 4. In step 2, days 0 and 4 leave, so day 2 points to "nothing" on the left and to day 5 on the right. In step 3, day 5 is taken; its left neighbour, day 2, leaves, and day 5 itself is at the edge, so it leaves too. Notice that each step removes two days from the line (or fewer at an edge) and keeps the middle one with a new value. That is why the line shrinks quickly and the work stays small.

Now the second sample. Season 1 is `1 3 4 3 1` with `k = 2`, which we ran above: 4, then the joined day worth 2, total 6. Season 2 is the forced case `4 3 4 9 2` with `k = 3`; we run it in the Testing part below, total 10. Season 3 is a single day worth 7 with `k = 1`: the heap holds one option, the code takes it, and the edge rule drops the day. Total 7.

### Lazy deletion, slowly

Most heaps cannot delete an item from the middle, or can only do it slowly. But our joins remove two days at every step, and those days still have entries in the heap. **Lazy deletion** is the standard way out: leave the stale entries where they are, and throw them away only when they come to the top.

To make this safe, every entry carries enough to check itself. Our entries are `(value, day)`. An entry is still good if the day is alive and the value is the day's current value. A day swallowed into a joined day fails the first test. A day whose value changed (the middle day of a join gets a new value) has its old entry failing the second test. So the loop at the top of each step pops entries until the top one passes both tests.

How much extra work is that? Every entry is pushed once, so it can be popped at most once. There are `n` entries at the start and at most one new entry per step, so at most `n + k` pops in all, stale or not. The total cost stays `O((n + k) log n)`.

### Where this idea comes from

You have met undo tickets before, in the lesson's rice trading: selling at a high price left behind a ticket that let a later, higher sale replace the earlier one. Here the ticket is a joined day, and using it replaces one practice day by its two neighbours. The common shape is: **every choice leaves behind an option, priced at exactly what changing that choice would gain, in the same heap as the fresh options**. The greedy then never has to look back on its own; looking back is just one more option to compare.

### Why the undo greedy is right

A greedy with undo tickets needs a reason to trust it. Here is the idea of the proof, in three steps.

**Step 1: compare the best plans for `k - 1` and `k` days.** Let `A` be a best plan with `k - 1` days and `B` a best plan with `k` days. Mark the days where they differ: picked in `A` but not in `B`, or the other way round. These days form separate **stretches** of the line. Inside a stretch, the marks alternate between "only in `A`" and "only in `B`", because neither plan picks two neighbours. So each stretch has either the same number of `A` and `B` days, or one more `B` day, or one more `A` day.

**Step 2: only one stretch matters.** A stretch with equal counts can be flipped inside `A` or inside `B` without changing their sizes. If flipping it improved either plan, that plan was not the best. So such a stretch is worth the same in both plans, and we may flip it in `B` to match `A`. Stretches with one more `B` day and stretches with one more `A` day come in pairs, plus exactly one extra "one more `B`" stretch, because `B` has one more day in total. A pair can be flipped together in `B` without changing its size, and by the same reasoning it must also be worth the same in both. After all that, `B` equals `A` with **one** stretch flipped, a stretch that gains one day.

**Step 3: the heap offers exactly those flips.** Every option in the heap is a stretch of the line that alternates around the current picks: an ordinary day is a stretch of length 1, and a joined day is a longer alternating stretch. Its value is exactly the change in the total if we flip it. So the best option in the heap is the best "one more day" flip, which by step 2 turns the best `(k - 1)`-plan into a best `k`-plan.

By induction on `k`, after `k` steps the total is the best total for `k` days.

> **Note:** You do not need to rebuild this proof in a contest. What you need is the pattern: "the best plan for `k + 1` differs from the best plan for `k` by one simple change, and the heap lists every simple change with its price." When you can say that sentence about a problem, a regret greedy with tickets is likely to work.

### Choosing the value for "does not exist"

The code uses `NONE`, a huge negative number, for a neighbour that does not exist and for a ticket that must not be offered. Two things matter when you choose it. First, it must be far below any real value: real values, including joined ones, stay between about `-5·10^10` and `5·10^10` here, so `-10^18` (or `LLONG_MIN / 4`) is safe. Second, never do arithmetic with it: adding two `NONE` values, or `NONE` minus a value, could overflow in C++ or Java. The code checks `lv > NONE and rv > NONE` **before** it adds. In JavaScript `-1e18` is fine too, because the checks come first and no sum ever includes it.

### Three more wrong turns

**Treating a missing neighbour as 0 points.** At the edge, it is tempting to write `lv = val[l] if l >= 0 else 0`. Then a day at the edge leaves a joined day worth `0 + right - val[i]`, which is usually negative, so it seems harmless. But when `k` is at its largest, the greedy is **forced** to take negative options, and this fake option can win. Taking it means "drop `i`, take only the right neighbour": the same number of days, but the code counts one more. On `4 3 4 9 2` with `k = 3` the right answer is 10 (days 0, 2, 4, the only plan), but the code with 0 at the edges prints 12, a total no valid plan reaches. **Lesson: a ticket must only be offered when the change it stands for is possible.**

**Forgetting lazy deletion.** When days 1 and 3 are swallowed into the joined day 2, their old entries are still inside the heap. If the code pops the top without checking `alive`, it can "pick" day 3 later, a day that no longer exists in the line. On the first sample, that gives 22 instead of 17. **Lesson: with lazy deletion, every pop must check that the entry still describes the current state.**

**The DP with `n · k` work.** It is correct, and on small tests it is the best way to check the greedy. On `10^5` days with `k = 5·10^4` it takes `5·10^9` steps. It is the slow idea of this problem, and the large tests are built so that it runs out of time.

We checked the greedy against an exhaustive search over all valid plans on thousands of random seasons (up to 10 days, all values of `k`, points up to 3, 10 or 1000 so that ties are common), and against the DP. All agree. Each wrong turn above disagrees within a few hundred seasons, and the edge mistake only shows up when `k` is at its largest, which is why our tests use that value often.

How should you test a regret greedy of your own? Three habits help. First, write the slow but surely correct method (here, the DP) and compare on many small random inputs. Second, make the random values **small**, like 1 to 3, so that ties are frequent: tie handling is where heap code breaks. Third, push the parameters to their limits: here, `k` equal to `(n + 1) / 2`, where the forced moves and the edge rules show up. A greedy that passes those three kinds of tests is very likely right, and if it fails, the failing case is small enough to run by hand.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the heap a **max-heap** of `(value, day)`? Yes. In Python we push `(-value, day)` into `heapq`.
- Before using the top, do we skip entries of dead days and entries whose value is out of date? Yes.
- When a neighbour is missing, is the joined value `NONE`, not 0? Yes, and the day is then dropped from the list.
- After joining, do the outer neighbours point to the middle day? Yes, both `right[left[i]]` and `left[right[i]]` are fixed.
- Is the total 64-bit? Yes, `long long` / `long`.
- Is `NONE` far below any real value, but not so far that `lv + rv` overflows? We only add values after checking they are not `NONE`, so there is no overflow.

[[code-tabs]]

C has no priority queue, so the C version writes a small max-heap of `(value, day)` pairs. The JavaScript version writes a tiny heap class; all totals stay below `2^53`, so plain `Number` values are exact. Java uses a `PriorityQueue<long[]>` with a comparator that puts the larger value first.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each take adds the best option in the heap to the total, and each merge computes the value of the new undo ticket from the two neighbours.

[[visual:nets-dry-run]]

When you read the frames, look at two things. On a take frame, check that the value added is the largest one in the line at that moment, joined days included. On a merge frame, check the new value by hand: it is the left neighbour's value plus the right neighbour's value minus the value just taken, or "does not exist" at an edge. The total after the last take frame is the answer.

### What is the time complexity?

There are `k` steps. Each step pops some stale entries and one live entry, and pushes at most one new entry. Every entry is pushed once and popped at most once, and there are at most `n + k` entries in total. So the time complexity is `O((n + k) log n)`, which is `O(n log n)` per season and `O(N log N)` over the file with `N ≤ 10^5`.

### What is the space complexity?

The arrays `val`, `left`, `right`, `alive` and the heap: `O(n)`.

### Interesting observations

- The greedy computes the best total for **every** `j = 1, 2, ..., k` on the way: after step `j`, `total` is the answer for `j` days. So one run answers all values of `k` at once.
- The gains of the steps never increase: step 1 adds the most, step 2 adds no more than step 1, and so on. In the first sample the gains are 9, 4, 4. This "decreasing gains" shape is what makes a regret greedy possible here.
- You can check those gains with the DP: the best totals for 1, 2 and 3 days in the first sample are 9, 13 and 17. The differences are 9, 4 and 4, never increasing. If you ever find a problem where these differences can go **up**, a one-step-at-a-time greedy cannot work there.
- A joined day can be joined again, and its value can become 0 or negative. With `k` at its largest, the last steps often take such options: they are forced, not chosen.
- The answer never depends on which of two tied options is taken first: the other one stays in the heap.
- Each step removes two days from the line: the two neighbours of the day taken, or, at an edge, the one neighbour and the day itself (only a day with no neighbours at all removes just one). So the line shrinks by about two days per step, and with `k = (n + 1) / 2` it is used up right at the end. That is another way to see that the plan is forced in that case: there is no slack left for any other choice.
- Nothing in the method needs the values to be integers or positive. It only adds and subtracts them and compares them in a heap.
- The proof compares the best `(k - 1)`-plan and the best `k`-plan and finds one alternating stretch between them. The same "alternating stretch" idea appears later in matching problems, under the name **augmenting path**.

### A second hand run: the forced case

The edge rule matters most when `k` is as large as it can be. Take `4 3 4 9 2` with `k = 3`.

```text
start:   0:4  1:3  2:4  3:9  4:2                 total 0
step 1:  take day 3 (9), total 9
         join 2, 3, 4 -> 4 + 2 - 9 = -3
         list: 0:4  1:3  3:-3*
step 2:  take day 0 (4), total 13
         day 0 is at the left edge: no joined day; day 1 is removed
         list: 3:-3*
step 3:  take day 3 (-3), total 10
         meaning: drop the 9, take days 2 and 4
```

The final total is 10, the only valid plan: days 0, 2 and 4. Step 3 took a **negative** option because it was the only one left. A code that had offered a fake edge ticket at step 2 (worth `0 + 3 - 4 = -1`) would have taken that one at step 3 instead, and printed `13 - 1 = 12`.

### Common mistakes

- Taking the best day and blocking its neighbours with no undo: `1 3 4 3 1`, `k = 2` gives 5, not 6.
- Treating a missing neighbour as 0: `4 3 4 9 2`, `k = 3` gives 12, a total no plan reaches.
- No lazy deletion: picking a day that was already swallowed into a joined day.
- Forgetting to relink the outer neighbours after a join, so later joins use the wrong neighbours.
- Storing the total or the values in 32-bit `int`: the total can reach `5·10^10`.
- The `O(n · k)` DP on the large tests: correct but far too slow.
- Using a min-heap by mistake (in C++, `priority_queue` is already a max-heap; in Java, `PriorityQueue` is a min-heap and needs a comparator).

### How the tests catch each mistake

Seasons made of groups `x, y, x` with `x < y < 2x` make the middle day look best and the two sides win together, which catches the no-undo greedy. Seasons with `k` at its largest and big values one step in from the edges make the forced negative options appear, which catches the edge-as-0 mistake. Large seasons with `n = 10^5` and `k = 5·10^4` stop the `n · k` DP. Values near `10^6` with `k = 5·10^4` push the total past `2^31`. And any code without lazy deletion goes wrong already on the first sample.

### Edge cases our tests check

Each of these was chosen because it breaks at least one plausible mistake: the single day breaks loops that expect two neighbours, and the largest `k` breaks code that offers tickets at the edges.


`n = 1`; `n = 2` with `k = 1`; `k = 1` (just the best day); `k = (n + 1) / 2` on odd and even `n`; all days equal; the best day at day 0 and at day `n - 1`; zigzag seasons where every other day is big; and seasons of `10^5` days with values near `10^6`.

### Interview follow-ups

- "The days form a circle: day 0 and day `n - 1` are neighbours." The same greedy works, and is even simpler: there are no edges, so every day always has two neighbours and every ticket is offered. Only `k ≤ n / 2` must hold.
- "Pick **at most** `k` days." Stop early when the best option in the heap is no longer positive.
- "Two picked days must be at least `d` days apart, for `d ≥ 3`." The joined-day trick no longer works directly; a DP or a binary search on a penalty (sometimes called the "Aliens trick") is the usual tool.
- "Print the chosen days." Keep, for each joined day, the stretch it stands for, and flip the stretch when the ticket is used; or rebuild the plan from the DP on small inputs.
- "The points can be negative." The greedy still finds the best plan with exactly `k` days; it simply takes negative options when it must.
- "Answer the question for every `k` from 1 to `(n + 1) / 2`." Run the greedy once with the largest `k` and print the running total after each step: `O(n log n)` for all answers together, while the DP would need `O(n^2)`.
- "Each picked day must be followed by a rest day, but two rest days in a row are also fine." That is our problem. "At least two rest days after each practice" is the distance-3 version from above, and the joined-day trick does not carry over.

**Reflection: when a greedy choice blocks its neighbours, give it a way back: price "undo this choice and take its neighbours" as a new option, put it in the same heap, and let the heap decide; one more chosen item per step, and the best change each time, is all the proof needs.**
