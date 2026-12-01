## Problem

**Painters offer to paint the metres `[l, r)` of a lane at `c` rupees per metre. Every metre of `[0, L)` goes to the cheapest painter who covers it. Print the total cost, or `-1` if some metre has no offer.**

```text
Input        Output
2            31
10 4         -1
0 6 5
2 8 3
5 10 4
7 9 1
4 2
0 2 5
3 4 1
```

In the first lane the cheapest painter changes along the way: 5 rupees for `[0, 2)`, 3 for `[2, 7)`, 1 for `[7, 9)` and 4 for `[9, 10)`. That is `10 + 15 + 2 + 4 = 31`. In the second lane nobody offers metre 2, so the lane cannot be finished: `-1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask: "must the whole lane be painted?" (yes, otherwise `-1`), "can one metre be split between painters?" (no need: a metre goes to one painter, the cheapest) and "how big can the bill get?" (`10^10`, so 64-bit). The last answer saves you from a wrong answer that only shows on the biggest tests.

Let's break the statement into its **key parts**:

- The lane is **`[0, L)`**: metres `0` to `L - 1`.
- An offer `l r c` covers the metres **`[l, r)`** at **`c` rupees per metre**.
- Offers can **overlap**. A metre covered by several offers goes to the **cheapest** one.
- The answer is the **sum** over all metres of the cheapest price of that metre.
- If **any** metre has no offer at all, print **`-1`**.

Let's write the answer as a formula, because it tells us what to compute:

```text
total = sum over metres m in [0, L) of  min { c : l <= m < r }
```

Before any logic, let's write the shape of the function we will fill in:

```python
def cheapest_paint(length, offers):
    # offers: a list of (l, r, c), in any order
    # return: the sum over metres of the cheapest covering c, or -1 if a metre has no offer
    ...
```

We don't know the inside yet. But we know it takes one lane and returns one number.

### Questions about the input

- Can a lane have one offer? **Yes**, `n ≥ 1`.
- Do offers stay inside the lane? **Yes**, `0 ≤ l < r ≤ L`.
- Are the offers sorted? **No.**
- Can two offers be equal, or have the same price? **Yes.**
- How big are the numbers? `L` **up to `10^6`**, `c` **up to `10^4`**.
- How many offers? **Up to `3 · 10^4` in all lanes together.**

### Questions about overlapping offers

- If two offers cover a metre, can we use both on that metre? **No need**: the metre goes to one painter, and the cheaper one is never worse.
- Does a painter have to paint all of their range? **No.** An offer is a price, not a job; a painter may get only some metres of it, or none.
- Does it matter who painted the metre next to this one? **No.** Each metre is decided alone, which is what makes the formula above a simple sum.

### Questions about the output

- Can the answer be `-1`? **Yes**, if some metre is not covered.
- How big can the answer be? **Up to `10^6 · 10^4 = 10^10`**. That is above `2147483647`, the largest 32-bit `int`, so the total must be a `long long` or `long`.
- Can the answer be 0? **No**: every price is at least 1 and the lane has at least 1 metre.

> **Note:** Overflow bugs are the quietest bugs. A Java `int` does not crash at `2147483647`; it wraps around to a negative number and your program prints it with a straight face. When a sum of products can be large, write the bound down (`10^6 · 10^4`) and pick the type before you write the loop.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
L = 5, offers: 0 5 7                 ->  35
```

**Why this example?** The simplest case with an answer: one painter covers everything, so the cost is `5 · 7`.

```text
L = 6, offers: 0 3 1 | 3 6 7 | 0 6 5   ->  3 + 15 = 18
```

**Why this example?** The cheap painter `0 3 1` stops at metre 3, exactly where `3 6 7` starts. For metres 3, 4 and 5 the cheap offer is **over**, so the best price there is 5, not 1. This is the hand-over trap: an offer that ends at `r` does not cover metre `r`.

```text
L = 4, offers: 0 2 5 | 3 4 1            ->  -1
```

**Why this example?** Metre 2 has no offer. Even though everything else is covered, the answer is `-1`.

We will use the first sample for the hand run: its cheapest painter changes four times, one offer starts while another is running, and some offers end while others continue.

Some observations:

- Between two neighbouring "event points" (an `l` or an `r`), the set of offers covering a metre does not change, so the cheapest price does not change either.
- So the lane splits into at most `2n + 1` **pieces**, each with one price.
- The answer is the sum of `price · length` over the pieces.

### Brute force

Let's start from index 0 and do the most direct thing: for every metre, look at every offer and take the cheapest one that covers it.

For the first lane, metre 0: offers `0 6 5` covers it; `2 8 3` does not (2 > 0); `5 10 4` does not; `7 9 1` does not. Cheapest 5. Metre 1: the same, 5. Metre 2: `0 6 5` and `2 8 3`: cheapest 3. And so on up to metre 9.

```python
total = 0
for m in range(L):
    costs = [c for (l, r, c) in offers if l <= m < r]
    if not costs: return -1
    total += min(costs)
```

It is correct, but it does `L · n` checks: up to `10^6 · 3 · 10^4 = 3 · 10^10`. Hopeless, even before we think about the time limit of one second.

A smarter brute force uses the pieces. Cut the lane at `0`, `L`, and every `l` and `r`. In each piece, look at every offer once:

```text
piece     offers covering it            cheapest   cost
[0, 2)    0 6 5                         5          10
[2, 5)    0 6 5, 2 8 3                  3          9
[5, 6)    0 6 5, 2 8 3, 5 10 4          3          3
[6, 7)    2 8 3, 5 10 4                 3          3
[7, 8)    2 8 3, 5 10 4, 7 9 1          1          1
[8, 9)    5 10 4, 7 9 1                 1          1
[9, 10)   5 10 4                        4          4
```

Total `10 + 9 + 3 + 3 + 1 + 1 + 4 = 31`. Correct. This is our checker for small tests. But it still looks at every offer for every piece: about `6 · 10^4` pieces times `3 · 10^4` offers, `1.8 · 10^9` checks. Our anti tests have lanes with `3 · 10^4` offers exactly to stop it.

What are the faster boxes we could aim for?

- `O(n log n)`: **sort** the offers by start, and keep the running offers in a **heap**, so the cheapest one is always on top.
- `O(L α(L))`: sort offers by **price** and paint the unpainted metres of each, skipping painted ones with a "next unpainted metre" structure. We will look at it later.

The table above shows the key question for each piece: "among the offers that have started and not yet ended, which is the cheapest?" That is a **minimum over a changing set**, the exact job of a min-heap.

### Optimal

Sort the offers by `l`. Walk along the lane with a position `x`, starting at 0. Keep a min-heap of `(c, r)` for the offers that have **started** (`l <= x`).

At each step:

1. Push every offer with `l <= x` that is not yet in the heap.
2. Throw away offers at the top of the heap that have **ended**: while the top has `r <= x`, pop it. (An offer with `r == x` does not cover metre `x`.)
3. If the heap is empty, nobody covers metre `x`: return `-1`.
4. The top `(c, r)` is the cheapest offer covering metre `x`. It stays the cheapest until it ends at `r`, or until a **new** offer starts (it might be cheaper). So the step ends at `nxt = min(r, next start, L)`.
5. Add `c · (nxt - x)` and move `x = nxt`.

Why only throw away **at the top**? Offers that ended but sit deeper in the heap do no harm: they are not the cheapest, so we never use them. When one of them rises to the top later, step 2 removes it. This is called **lazy deletion**, and it saves us from searching the heap for old offers.

Let's run it by hand from index 0 on the first lane. Sorted by `l`: `0 6 5 | 2 8 3 | 5 10 4 | 7 9 1`.

```text
x   pushed          popped (r <= x)     top (c, r)   next start   nxt   cost added   total
0   (5, 6)          -                   (5, 6)       2            2     5 · 2 = 10   10
2   (3, 8)          -                   (3, 8)       5            5     3 · 3 = 9    19
5   (4, 10)         -                   (3, 8)       7            7     3 · 2 = 6    25
7   (1, 9)          -                   (1, 9)       none         9     1 · 2 = 2    27
9   -               (1, 9), (3, 8)      (4, 10)      none         10    4 · 1 = 4    31
```

The answer is 31. Look at the last row: at `x = 9` the top `(1, 9)` has ended (`9 <= 9`), so it goes; the next top `(3, 8)` ended even earlier and goes too. The offer `(5, 6)` is still somewhere inside the heap, ended, but it is not on top, so we never touch it. The new top `(4, 10)` paints the last metre.

The second lane, sorted: `0 2 5 | 3 4 1`.

```text
x   pushed          popped (r <= x)     top (c, r)   next start   nxt   cost added   total
0   (5, 2)          -                   (5, 2)       3            2     5 · 2 = 10   10
2   -               (5, 2)              empty        -            -     -            -1
```

At `x = 2` the only started offer has ended and the next one starts at 3. Metre 2 is uncovered: `-1`.

```python
def cheapest_paint(length, offers):
    offers.sort()
    heap = []
    i = x = total = 0
    while x < length:
        while i < len(offers) and offers[i][0] <= x:
            heapq.heappush(heap, (offers[i][2], offers[i][1]))
            i += 1
        while heap and heap[0][1] <= x:
            heapq.heappop(heap)
        if not heap:
            return -1
        c, r = heap[0]
        nxt = min(r, offers[i][0] if i < len(offers) else length, length)
        total += c * (nxt - x)
        x = nxt
    return total
```

> **Note:** Step 4 must stop at the **next start** too. If it only stopped at `r`, then in the first lane the step from `x = 2` would run with price 3 all the way to 8, and the 1-rupee painter who starts at 7 would never be used. A step may only run while nothing about the "cheapest" question can change.

Why a heap, and not just a variable for "the cheapest so far"? Because the cheapest offer can **end**, and then we need the second cheapest, and after that maybe the third. A single variable forgets them. A sorted list would remember them, but inserting into the middle of a list costs `O(n)`. A heap gives the smallest in `O(1)` and adds or removes in `O(log n)`, which is exactly the mix this sweep needs. In C++ a `multiset` or in Java a `TreeMap` would also work, with real deletion instead of lazy deletion; the heap is just the lightest tool.

What about **equal prices**? If two running offers have the same price, it does not matter which one is on top: the cost per metre is the same. The heap compares `(c, r)` pairs, so among equal prices the one that ends first is on top. That only makes a step end a little earlier, and the next step continues with the same price. The total is unchanged.

Why is the number of steps small? Every step ends at an `r`, at a next start, or at `L`. Each start can end a step only once (after that, `i` has moved past it). Each offer's `r` ends a step only while that offer is on top, and after the step `x = r`, so the offer is popped right away. So there are at most `2n + 1` steps. Each push and pop costs `O(log n)`, and every offer is pushed once and popped at most once. In total `O(n log n)`, plus the sort.

Why is the answer right? Inside one step, from `x` to `nxt`, the set of started offers does not change (no new start before `nxt`), and the top offer covers every metre of the step (it ends at `r ≥ nxt`). Every other started offer that covers these metres has a price at least the top's price, because the heap orders by price, and the ended ones deeper inside cover nothing. So the top's price is exactly the cheapest price for every metre of the step.

Let's also run the hand-over example, `L = 6` with `0 3 1 | 3 6 7 | 0 6 5`. Sorted by `l` it is `0 3 1 | 0 6 5 | 3 6 7`. At `x = 0` we push `(1, 3)` and `(5, 6)`; the top `(1, 3)` paints up to `min(3, next start 3, 6) = 3`: cost 3. At `x = 3` we push `(7, 6)`; the top `(1, 3)` has `3 <= 3`, so it is popped; the new top `(5, 6)` paints up to 6: cost 15. Total 18. The test `r <= x` is what removes the 1-rupee painter at exactly the right metre.

### Another way: cheapest painter first

There is a second correct method that is worth knowing, because it thinks about the problem from the other side. Sort the offers by **price**. Go through them from cheapest to most expensive, and give each offer every metre in its range that nobody has taken yet. A metre's first painter is then its cheapest painter, so the total is right. At the end, if some metre is still unpainted, the answer is `-1`.

On the first lane, sorted by price: `7 9 1 | 2 8 3 | 5 10 4 | 0 6 5`. The 1-rupee offer takes metres 7 and 8 (cost 2). The 3-rupee offer takes metres 2 to 6, skipping 7 (cost 15). The 4-rupee offer takes metre 9 only, since 5 to 8 are taken (cost 4). The 5-rupee offer takes metres 0 and 1 (cost 10). Total 31, the same as the sweep, which is a good sign that both methods are right.

Done naively, each offer walks its whole range, `O(L)` per offer. The fix is a "next unpainted metre" array `nxtFree`, where `nxtFree[m]` points to the first metre at or after `m` that is still free. After painting metre `m`, set `nxtFree[m] = m + 1`, and follow the pointers with path compression, as in a disjoint-set union. Then every metre is painted once and later jumps are almost free: `O(L α(L) + n log n)` in total. It is a lovely trick, but it needs an array of size `L`, and the heap sweep does not.

Now let's look at some wrong turns, because each one is a mistake learners really make.

**Wrong turn 1: pop only when `r < x`.** It looks almost the same as `r <= x`. On `0 3 1 | 3 6 7 | 0 6 5` at `x = 3`, the cheap offer `(1, 3)` stays on top, and the code charges 1 rupee for metres it does not cover. Depending on how the step is cut, it either charges the wrong price or makes no progress at all. **Lesson: a half-open offer `[l, r)` is already over at metre `r`.**

**Wrong turn 2: keep the total in an `int`.** On the second sample a single offer `0 1000000 9999` costs `9999000000`. A Java `int` wraps it to a negative number. Even `c * (nxt - x)` must be computed in 64 bits, because each factor fits in an `int` but the product does not. **Lesson: cast before you multiply, not after.**

**Wrong turn 3: skip the uncovered metres.** If the heap is empty, some learners jump to the next start and continue, "since nobody can paint there, it costs nothing". But the lane must be painted. **Lesson: read what the empty case means in the story; here it means failure, not zero.**

**Wrong turn 4: stop a step only at `r`.** This is the mistake from the note: a cheaper offer that starts in the middle is ignored until the current one ends. **Lesson: the cheapest choice can change at any event, start or end.**

**Wrong turn 5: cheapest painter first, but walking every metre of every range.** The method from the section above is correct, but without the "next unpainted metre" pointers each offer walks its whole range, even over metres that are already painted. With `3 · 10^4` long offers that is up to `3 · 10^10` steps. **Lesson: a correct greedy can still be too slow; count the steps of the inner loop, not just the outer one.**

**Wrong turn 6: a difference array of prices.** A difference array adds; it cannot take a minimum. Writing `diff[l] += c` and `diff[r] -= c` gives the **sum** of prices on each metre, not the cheapest. **Lesson: prefix sums answer "how much in total", not "what is the smallest".**

Let's recap what we found:

1. The answer is a sum over pieces of (cheapest covering price) · (piece length).
2. Sort offers by start; keep started offers in a min-heap by price; pop the top while it has ended (`r <= x`); empty heap means `-1`.
3. Each step runs to `min(r, next start, L)`, adds `c · (nxt - x)` in 64 bits. `O(n log n)`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we sort the offers by `l`? **Yes.**
- Do we push every offer with `l <= x` before looking at the top? **Yes.**
- Is the pop test `r <= x`? **Yes.**
- Do we return `-1` when the heap is empty? **Yes.**
- Does a step stop at the next start as well as at `r` and `L`? **Yes.**
- Is the total 64-bit, and is `c · (nxt - x)` computed in 64 bits? **Yes.**
- Does `x` always grow? **Yes**: `nxt > x`, because the top has `r > x`, the next start is `> x` (all starts `<= x` were pushed), and `L > x`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking, and in the few lines that decide when to push, when to pop and where to stop.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one step of the sweep: the cheapest running offer paints from `x` up to the next moment something can change.

[[visual:paint-dry-run]]

### What is the time complexity?

Sorting is `O(n log n)`. Each offer is pushed once and popped at most once, `O(log n)` each, and there are at most `2n + 1` steps. So the time complexity is `O(n log n)` per lane, `O(N log N)` in all with `N ≤ 3 · 10^4`. It does not depend on `L` at all.

### What is the space complexity?

`O(n)` for the offers and the heap.

### Interesting observations

- This is the "minimum rooms" heap turned around: there the heap holds end times to count rooms; here it holds prices to pick the cheapest running offer. The lazy deletion is the same idea in both.
- Lazy deletion works because we only ever ask about the **top**. A wrong value deep inside a heap is harmless until it rises; then we check it.
- The answer is a sum of a **minimum** over pieces. Sums alone would be a difference array; minimums need an ordered structure such as a heap or a multiset.
- The DSU solution (cheapest first, skip painted metres) is a completely different road to the same answer. Two independent methods that agree are a strong check.
- The heap sweep never needs the value of `L` for its speed, only for where to stop. Methods that loop over metres are fast only because `L ≤ 10^6`; the sweep would work the same for `L = 10^18`.

### Common mistakes

- Popping only when `r < x`: an offer is used on the metre where it has already ended.
- An `int` total or an `int` product `c · length`.
- Treating an uncovered metre as free instead of returning `-1`.
- Stepping to `r` without stopping at the next start.
- Forgetting to sort the offers by start before the sweep.
- Pushing an offer only when `l == x` instead of `l <= x`: if a change in the code ever lets `x` jump past a start, that offer is lost for good. The `<=` test costs nothing and keeps the code safe.
- Returning `0` for an empty heap because the variable `total` happened to start at 0.

### Edge cases our tests check

A single offer over the whole lane; a cheap offer that ends exactly where a pricey one starts (the hand-over); lanes with one uncovered metre anywhere, at the start, in the middle or at the end; offers with equal prices; costs near `10^4` over `10^6` metres (totals near `10^10`); and lanes with `3 · 10^4` offers, where checking every offer for every piece needs about `1.8 · 10^9` steps.

> **Note:** For sweep-with-heap problems, test three moments by hand: an offer that starts while another is cheapest, an offer that ends exactly at a start, and a stretch with nothing in the heap. Those three cover almost every bug in this pattern.

How do our anti tests stop the per-piece scan? One lane has `3 · 10^4` offers, so close to `6 · 10^4` pieces. The scan looks at all offers for each piece: about `1.8 · 10^9` checks, and `wrong-slow-scan.py` runs out of time. The heap sweep does about `6 · 10^4` heap operations on the same lane.

> **Note:** You will remember this pattern better if you name its three parts out loud: **sort by start**, **heap of what is running**, **pop the top while it has ended**. Saying the names when you meet the next sweep-with-heap problem is a small act of retrieval practice, and it makes the pattern yours.

### Interview follow-ups

- "Print which painter paints which stretch." Record `(x, nxt, painter id)` at each step and join neighbouring stretches with the same painter.
- "Each painter can paint at most `k` metres." Now the cheapest choice depends on how much each painter has left; this becomes a flow or a more careful greedy problem.
- "Offers arrive one by one, and you must answer after each." Keep a segment tree over the metres with "set to min" updates, or use the DSU method in price order if all offers are known.
- "Find the cheapest way to paint at least `M` metres, not the whole lane." Sort the pieces by price and take the cheapest metres first.
- Related problems in this chapter: `mithai-oven-turned-away` (a heap of end times decides who is busy), `tv-room-k-viewers-minutes` (a sweep that counts instead of picking the cheapest) and `teachers-common-free-gaps` (pieces where nobody is present).

**Reflection links a new idea to an old one: the sweep cuts the lane at every start and end, exactly like the brute force did; the heap only replaces "look at every offer in this piece" with "look at the top", and lazy deletion keeps that top honest.**
