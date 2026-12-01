## Problem

**`k` identical ovens. Orders need an oven during `[l, r)` and are handled by start time, equal starts in register order. An order that finds no free oven at its start is turned away. Print how many are turned away.**

```text
Input        Output
2            2
6 2          2
0 30
10 20
15 40
20 50
35 60
45 70
3 1
0 10
0 5
5 8
```

On the first day the two ovens take `0 30` and `10 20`. At minute 15 both are busy, so `15 40` is turned away. At minute 20 the oven of `10 20` is free again and takes `20 50`; at minute 35 the oven of `0 30` takes `35 60`; at minute 45 both are busy, so `45 70` is turned away: 2 orders. On the second day the single oven takes `0 10`, the order written first. `0 5` starts at the same minute but comes later in the register, so it is turned away, and so is `5 8`: 2 orders.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. This problem is a **simulation with fixed rules**: there is nothing to optimise, only rules to follow exactly. So the important questions are about the rules: "in what order are orders handled?", "what if two start together?", "is an oven that empties at minute 30 free at minute 30?". Each of these has a definite answer in the statement, and each one is tested.

Let's break the statement into its **key parts**:

- There are **`k` ovens**, all the same.
- An order needs **one** oven during **`[l, r)`**.
- Orders are handled **by start minute `l`**; equal starts go in **register order**.
- An oven whose order ends at minute `x` is **free at minute `x`**.
- If no oven is free at `l`, the order is **turned away** for good.
- We print **one number** per day: how many orders were turned away.

Before any logic, let's write the shape of the function we will fill in:

```python
def turned_away(orders, k):
    # orders: (l, r) pairs in register order
    # k: the number of ovens
    # return: how many orders find no free oven at their start minute
    ...
```

We don't know the inside yet. But we know it takes one day and returns one count.

### Questions about the input

- Can a day have one order? **Yes**, `n ≥ 1`.
- Is `k` at least 1 and at most `n`? **Yes.**
- Are the orders sorted? **No**: they are in register order.
- Can two orders have the same start? **Yes**, and then the register order decides.
- How big are the minutes? **From 0 up to `10^6`.**
- How many orders? **Up to `5 · 10^4` in all days together.**

### Questions about the rules

- Does a turned-away order use an oven later? **No**, it is gone.
- Is the choice of oven important? **No**: the ovens are the same, so any free oven gives the same future.
- Does a long order that started earlier have priority over a short one starting later? **No**: only the start minute and the register order matter.
- Can an order start in an oven at minute 30 when another order leaves it at minute 30? **Yes.**

### Questions about ties

- Two orders start at the same minute and one oven is free: who gets it? **The one written first in the register.**
- An order ends at minute 30 and another starts at minute 30: does the new one see that oven as free? **Yes.**
- Two orders start at the same minute and both are turned away: does their order matter then? **No**, the count is the same.

### Questions about the output

- Can the answer be 0? **Yes**, when the ovens are never all busy at a start.
- Can it be `n - k`? **Yes**, when all orders overlap: the first `k` get ovens and the rest are turned away.
- Can it be bigger than `n - k`? **No**: the first `k` orders always find a free oven.

> **Note:** "Is the choice of oven important?" deserves a moment. If the ovens were different (say, a big and a small one), which free oven an order takes would matter. Here they are the same, so we do not need to know **which** oven is free, only **how many** ovens are busy and **when** each will be free. That is exactly what a heap of end times stores.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 1, orders: 0 5 | 5 10 | 10 15     ->  0
```

**Why this example?** Each order starts exactly when the one before ends. With one oven, all three fit, because an oven is free at the minute its order ends. Code that frees an oven only after that minute turns away two orders.

```text
k = 1, orders: 0 10 | 0 5 | 5 8       ->  2
```

**Why this example?** Two orders start at minute 0. The register says `0 10` comes first, so it takes the only oven, and both later orders find it busy. If we broke the tie by the shorter order instead, `0 5` would take the oven, `0 10` would be turned away, and `5 8` would fit: the answer would be 1. The tie rule changes the answer.

```text
k = 3, orders: three times 0 1000000   ->  0
```

**Why this example?** Exactly `k` orders that all overlap: each gets its own oven, and nobody is turned away. One more such order would be turned away.

We will use the first sample for the hand run. Its first day has ovens freeing up exactly at a start (minute 20), orders turned away while both ovens are busy, and its second day has the tie at minute 0.

Some observations:

- At an order's start minute `l`, the only thing that matters is **how many accepted orders are still baking** at `l`, that is, accepted orders with `l' ≤ l < r'`.
- If that number is less than `k`, the order is accepted; otherwise it is turned away.
- Accepted orders that ended at or before `l` will never matter again, because later orders start at `l` or later.

### Brute force

Let's start from index 0 and follow the rules literally. Sort the orders by start, keeping the register order for ties. For each order, count the accepted orders still baking at its start by checking all of them.

For the first day, sorted: `0 30 | 10 20 | 15 40 | 20 50 | 35 60 | 45 70`.

```text
order    accepted so far                 baking at l          count < 2?   result
0 30     -                               none                 0 < 2 yes    accept
10 20    0 30                            0 30                 1 < 2 yes    accept
15 40    0 30, 10 20                     0 30, 10 20          2 < 2 no     away (1)
20 50    0 30, 10 20                     0 30 (10 20 ended)   1 < 2 yes    accept
35 60    0 30, 10 20, 20 50              20 50                1 < 2 yes    accept
45 70    0 30, 10 20, 20 50, 35 60       20 50, 35 60         2 < 2 no     away (2)
```

Two turned away. Correct.

```python
accepted = []
for (l, r) in orders sorted by start (stable):
    baking = number of (a, b) in accepted with a <= l < b
    if baking < k: accepted.append((l, r))
    else: away += 1
```

It is correct, and it is our checker for small tests. But it checks all accepted orders for each new one: `O(n^2)`, about `1.25 · 10^9` steps for `5 · 10^4` orders.

A second idea is closer to the shop: keep a list of `k` ovens with the minute each one becomes free, and for each order scan the ovens for a free one. That is `O(n · k)`. With `k` around `2.5 · 10^4` and `5 · 10^4` orders it is again about `10^9` steps. Our anti tests have exactly such days, with long orders so the ovens are full most of the time.

Here is the oven scan on the first day, with ovens A and B, both free from minute 0. `0 30` takes A (free from 0); A is busy until 30. `10 20` scans A (busy until 30), then B (free): B until 20. `15 40` scans A (30 > 15) and B (20 > 15): turned away. `20 50` scans A (busy) and B (20 <= 20, free): B until 50. `35 60` finds A free (30 <= 35): A until 60. `45 70` finds A busy until 60 and B busy until 50: turned away. Two, the same answer. The scan is right; it is only slow when `k` is large, because each order may look at every oven.

What are the faster boxes we could aim for?

- `O(n log n)` for the sort, then `O(log k)` per order: a **heap** of the busy ovens' end times.
- An `O(1)` per order method would need the end times in sorted order for free, which we do not have.

### Optimal

What does an order need to know? Only whether **some oven is free** at minute `l`. An oven is free if its last order ended at or before `l`. So keep the **end times of the busy ovens** in a **min-heap**:

1. Sort the orders by `l`, keeping register order for equal `l` (a stable sort).
2. For each order `(l, r)`:
   - Pop every end time `<= l` from the top of the heap: those ovens are free again.
   - If the heap has fewer than `k` end times, some oven is free: push `r`.
   - Otherwise all `k` ovens are busy: count the order as turned away.

Why pop **all** end times `<= l`, not just one? An oven that is free at minute `l` is also free at every later minute, and later orders start at `l` or later. So once an end time is `<= l`, that oven is free for the rest of the day until it gets a new order. Popping it now just keeps the heap's size equal to the number of busy ovens.

Why does the heap's **size** tell us the answer, and not some search for a free oven? Because the ovens are identical. After the pops, every end time in the heap is `> l`, so every one of those ovens is busy at minute `l`. If there are fewer than `k` of them, the rest of the ovens are free. We never need to know which oven; the count is enough.

Let's run it by hand from index 0. The first day, `k = 2`, sorted: `0 30 | 10 20 | 15 40 | 20 50 | 35 60 | 45 70`.

```text
order    pop (end <= l)    heap after pops   size < 2?   action        heap after   away
0 30     -                 {}                yes         push 30       {30}         0
10 20    -                 {30}              yes         push 20       {20, 30}     0
15 40    -                 {20, 30}          no          turn away     {20, 30}     1
20 50    20                {30}              yes         push 50       {30, 50}     1
35 60    30                {50}              yes         push 60       {50, 60}     1
45 70    -                 {50, 60}          no          turn away     {50, 60}     2
```

Two turned away. Look at the order `20 50`: the end time 20 is popped because `20 <= 20`. The oven of `10 20` is free at minute 20, exactly as the rules say.

The second day, `k = 1`. A stable sort by start keeps `0 10` before `0 5`: `0 10 | 0 5 | 5 8`.

```text
order    pop (end <= l)    heap after pops   size < 1?   action        heap after   away
0 10     -                 {}                yes         push 10       {10}         0
0 5      -                 {10}              no          turn away     {10}         1
5 8      -                 {10}              no          turn away     {10}         2
```

Two turned away.

```python
def turned_away(orders, k):
    orders = sorted(orders, key=lambda o: o[0])
    busy = []
    away = 0
    for l, r in orders:
        while busy and busy[0] <= l:
            heapq.heappop(busy)
        if len(busy) < k:
            heapq.heappush(busy, r)
        else:
            away += 1
    return away
```

> **Note:** "Stable" is the whole tie rule. Python's `sorted`, Java's `Arrays.sort` on objects and JavaScript's `Array.prototype.sort` are stable, so sorting by `l` alone keeps the register order. C++ `std::sort` is **not** stable; use `std::stable_sort`, or sort by the pair `(l, index)`. Sorting by the pair `(l, r)` is a different rule and gives wrong answers. When in doubt about stability in a new language, put the register index into the sort key: it costs one extra number and removes the question for good.

Let's also say why the heap simulation follows the rules exactly, as an invariant: after the pops for an order with start `l`, the heap holds exactly the end times of the accepted orders that are still baking at minute `l`. Every accepted order is pushed once. It is popped only when its end is `<= l` for the current `l`, that is, when it is no longer baking now or at any later start. So the heap size after the pops is the number of ovens busy at `l`, which is exactly what the rule asks about.

There is a small surprise hiding here: when the heap is full, popping **one** end time `<= l` would already be enough to accept the order, because we only need one free oven. Popping all of them is not needed for the answer, but it keeps the heap small and the code simple, and it costs nothing extra in total, since every end time is popped at most once anyway.

How many heap operations happen? Each order is pushed at most once and popped at most once, so at most `2n` operations, each `O(log k)`. With the sort, the whole day is `O(n log n)`.

Is this the same as the "minimum rooms" method from the lesson? Almost. There the heap answered "how many rooms do we need so that **nobody** is turned away?", and the heap was allowed to grow. Here the number of ovens is **fixed** at `k`, and the heap is capped at size `k`. When the cap is reached, the order is turned away instead of opening a new room. The minimum rooms answer is exactly the smallest `k` for which our answer is 0.

Now let's look at some wrong turns, because each one is a mistake learners really make.

**Wrong turn 1: sort by `(l, r)`.** In C++, sorting a `vector<pair<int,int>>` does this by default. On the second day it puts `0 5` before `0 10`, gives the oven to `0 5`, and then `5 8` fits after it: 1 turned away instead of 2. **Lesson: when the statement gives a tie rule, the sort must implement exactly that rule, and nothing extra.**

**Wrong turn 2: free an oven only when `end < l`.** On `0 5 | 5 10 | 10 15` with one oven, the order `5 10` sees end time 5, and `5 < 5` is false, so the oven looks busy. Two orders are turned away instead of none. **Lesson: half-open orders free their oven at their end minute; the test is `<=`.**

**Wrong turn 3: scan all ovens for each order.** It is the most natural simulation, and it is correct. But it is `O(n · k)`, too slow when there are many ovens. **Lesson: when only "is there a free one, and which frees up first" matters, a heap of end times replaces the scan.**

**Wrong turn 4: give the order to the oven that frees up first, even if it is still busy.** Some learners pop the smallest end time and push the new `r` without checking whether it is `<= l`, as if the order could wait. That is a different shop, one with a queue. **Lesson: read whether the problem allows waiting; here it does not.**

**Wrong turn 5: try to be clever and turn away the longest order instead.** "Gupta ji should drop the order that blocks the oven longest" sounds smart, and in a different problem (keep the most orders) it would be right. But the rules here are fixed: first come, first served. **Lesson: do not optimise a simulation; follow it. If the statement wanted the best plan, it would say so, and then a greedy like the one in `cricket-nets-fewest-cancels` would be the tool.**

It helps to compare this problem with `cricket-nets-fewest-cancels`. There, one net and a coach who may cancel **any** bookings: we searched for the best set, and the greedy by end was a proof-backed **choice**. Here, `k` ovens and an owner who follows **fixed rules**: there is no choice to make, and the "best" plan is not asked for. If Gupta ji were allowed to pick which orders to accept, he could sometimes accept more (for example by refusing one long order to fit two short ones), but the statement does not let him. Mixing up "simulate the rules" and "find the best" is one of the most common ways to solve the wrong problem.

Let's recap what we found:

1. The problem is a simulation: sort by start with a **stable** sort (register order for ties).
2. Keep a min-heap of busy ovens' end times; pop all ends `<= l`; push `r` if the heap has fewer than `k` items, otherwise count a turned-away order.
3. `O(n log n)` in all; scanning ovens is `O(n · k)` and too slow.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the sort by `l` **stable** (or by `(l, index)`)? **Yes.**
- Do we pop every end time `<= l` before deciding? **Yes.**
- Do we compare the heap size with `k`, not with `k - 1`? **Yes.**
- Do we push only accepted orders? **Yes**: a turned-away order never enters the heap.
- Does the count start at 0 for each day, and is the heap emptied between days? **Yes**: each call makes its own heap.

A last check with the sample: on the second day, print the sorted orders before the loop. If you see `0 10` before `0 5`, the tie rule is right; if you see `0 5` first, your sort is not doing what the statement says.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one order in the order they are handled: it either goes into a free oven, or finds all ovens busy and is turned away.

[[visual:oven-dry-run]]

### What is the time complexity?

Sorting is `O(n log n)`. Each order is pushed and popped at most once, `O(log k)` each. So the time complexity is `O(n log n)` per day, `O(N log N)` in all with `N ≤ 5 · 10^4`. The oven scan is `O(n · k)` and the brute force `O(n^2)`.

### What is the space complexity?

`O(n)` for the sorted orders, and at most `k` end times in the heap. The oven scan needs the same `O(k)` list, so the heap costs no extra memory for its speed.

### Interesting observations

- This is the lesson's minimum-rooms heap with a **cap**. The cap turns "how many rooms?" into "how many guests are turned away?".
- The ovens being identical is what lets one heap of end times stand for all of them.
- The tie rule (register order) only matters when ovens run out exactly at that minute. That is why random tests rarely catch a wrong tie rule, and our tests include days built for it.
- If orders could **wait** for the next free oven, the same heap would tell each order its waiting time: `max(0, top - l)`. Turning away and waiting are two small edits of one simulation.
- The smallest `k` with answer 0 is the peak number of orders that overlap at one minute: with that many ovens every order finds one free, and with fewer ovens at least one order must be turned away, because if all were accepted, that many orders would be baking at once.
- The heap never holds more than `k` end times, so its memory is bounded by the number of ovens, not by the number of orders. With `k = 1` the heap is just one number: the minute the only oven becomes free.

### Common mistakes

- An unstable sort, or a sort by `(l, r)`, which breaks the register order for equal starts.
- `end < l` instead of `end <= l`.
- Pushing the end time of a turned-away order.
- Keeping one heap for all days, so ovens stay busy from the previous day's orders.
- Scanning every oven for every order.

### Edge cases our tests check

One order and one oven; orders that start exactly when others end; many orders with the same start and different lengths (the tie rule); `k = n` (answer 0) and `k = 1`; all orders overlapping (answer `n - k`); minutes at the very edges, 0 and `10^6`; and days with `5 · 10^4` long orders and about `2.5 · 10^4` ovens, where scanning the ovens needs about `10^9` steps.

> **Note:** For simulation problems, write the rules as a numbered list before coding, in the exact words of the statement, and tick each rule against your code. Most simulation bugs are a rule that was "almost" followed, like the tie rule here.

How do our anti tests stop the oven scan? One day has `5 · 10^4` long orders and `2.5 · 10^4` ovens. Once the ovens fill up, almost every order scans all `2.5 · 10^4` ovens and finds them busy, so the scan does about `10^9` checks; `wrong-scan-ovens.py` runs out of time. The heap answers each of those orders by looking at its top: `O(log k)`.

> **Note:** From the science of learning: try to solve the "orders may wait" follow-up below on paper before reading its answer. Generating an answer yourself, even a wrong one, makes the right one stick far better than reading it first.

### Interview follow-ups

- "Print which orders are turned away." Keep the index with each order and print the indexes counted as away.
- "Orders may wait up to `w` minutes for an oven." Pop as before; if the heap is full, check whether the top end time is `<= l + w`; if so, the order starts at `max(l, top)` and its oven frees at that start plus `r - l`.
- "Ovens have numbers, and an order takes the lowest-numbered free oven." Then you need a second heap of free oven numbers, as in a hotel room allotment.
- "How many ovens would turn nobody away?" That is the minimum rooms question: the peak number of overlapping orders, found by the same heap without a cap or by a sweep.
- "Each oven has a cleaning time `c` after every order." Push `r + c` instead of `r`: the oven is free again only after cleaning.
- "Some orders are VIP and must never be turned away." Then the first-come rule breaks; you would need to plan ahead, which is a different and harder problem.
- Related problems in this chapter: `tv-room-k-viewers-minutes` (the peak of overlapping stays, which is the "no one turned away" number of ovens), `cricket-nets-fewest-cancels` (one net, but you choose whom to cancel) and `gali-paint-cheapest-cost` (a heap of running intervals with lazy deletion).

**Reflection links a new idea to an old one: the minimum-rooms heap asked how many rooms we need; put a cap of `k` on it and the same few lines answer how many guests a fixed hotel has to turn away.**
