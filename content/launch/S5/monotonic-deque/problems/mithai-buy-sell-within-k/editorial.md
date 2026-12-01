## Problem

**Given the khoya prices `p[1..n]` and a spoiling limit `k`, choose a buy day `i` and a sell day `j` with `1 ≤ j − i ≤ k`. Print the largest profit `p[j] − p[i]`. The profit may be negative, because the trade is compulsory. There are `t` seasons, and the days of all seasons add up to at most `10^5`.**

```text
Input              Output
1                  5
7 2
1 6 4 7 5 8 3
```

Buy on day 1 at 1 and sell on day 2 at 6: profit 5. The very cheap day 1 cannot be paired with the expensive day 6 (price 8), because the khoya would wait 5 days and `k` is only 2.

## Understand The Problem

Let's not jump to code. A minute spent on the exact rules saves an hour of debugging later.

> **Note:** In an interview, ask your questions before you write code. For "buy then sell" problems, always ask three things: "must I trade?", "can I buy and sell on the same day?" and "how far apart may the two days be?". Each answer changes the code in a different place.

Let's break the statement into its **key parts**:

- We pick **two days**, a buy day `i` and a sell day `j`.
- The sell day comes **strictly after** the buy day: `j − i ≥ 1`.
- The sell day comes **at most `k` days** after the buy day: `j − i ≤ k`.
- The trade is **compulsory**. If every allowed pair loses money, we still print the best pair, a negative number.
- Each season (test case) is **independent**.

Before any logic, let's write the shape of the function we will fill in:

```python
def best_trade(p, k):
    # p: prices of the days, from day 1 to day n (index 0 to n - 1 in code)
    # k: the khoya must be sold at most k days after it was bought
    # return: the largest p[j] - p[i] over all 1 <= j - i <= k
    ...
```

We don't know the inside yet. But we know the input, the output, and the size.

### Questions about the input

- How many days in one season? **From 2 to `10^5`.** So there is always at least one allowed pair: day 1 and day 2.
- How big is `k`? **From 1 to `n − 1`.** With `k = n − 1` there is no real limit; with `k = 1` only neighbours count.
- What are the prices? **Whole numbers from 1 to `10^5`.** No zero, no negatives.
- Can prices repeat? **Yes.** Many days may have the same price.
- How many seasons? **Up to `10^4`**, but all the days together are at most `10^5`.

### Questions about the method

- May we try every pair? **Correct, but slow.** With `n = 10^5` and `k = 5 · 10^4` there are about `3.75 · 10^9` allowed pairs.
- May we sort the prices? **No.** The order of the days is the whole point: a buy day must come before its sell day.
- Do we need to know which days give the answer? **No**, only the profit.

### Questions about the output

- Can the answer be negative? **Yes.** If prices only fall, every trade loses.
- Can the answer be 0? **Yes**, for example when all prices are equal.
- How large can it get? Between `1 − 10^5 = -99999` and `10^5 − 1 = 99999`. A 32-bit `int` is enough. This is one of the few problems in this chapter where overflow is not a trap.

Now we know the rules. Let's look for the solution.

## Coming Up With The Solution

Let's look at a few examples first. In the examples, days are numbered from 1, as in the statement.

```text
p = 5 9, k = 1
only pair: buy day 1, sell day 2 -> 9 - 5 = 4
answer 4
```

**Why this example?** The smallest input. There is exactly one pair, so the answer is forced.

```text
p = 9 7 4 2, k = 1
pairs: 7 - 9 = -2,  4 - 7 = -3,  2 - 4 = -2
answer -2
```

**Why this example?** Every pair loses. The answer is the smallest loss, -2, not 0. A solution that starts its answer at 0 prints 0 here and is wrong.

```text
p = 1 5 9 3
k = 1:  5 - 1 = 4,  9 - 5 = 4,  3 - 9 = -6            answer 4
k = 2:  also 9 - 1 = 8 and 3 - 5 = -2                answer 8
```

**Why this example?** The same prices give different answers for different `k`. The cheap day 1 helps day 3 only when the khoya may wait 2 days. This is exactly where an off-by-one in the window shows up.

```text
p = 1 6 4 7 5 8 3, k = 2
sell day 2: buy days 1        cheapest 1  -> 6 - 1 = 5
sell day 3: buy days 1..2     cheapest 1  -> 4 - 1 = 3
sell day 4: buy days 2..3     cheapest 4  -> 7 - 4 = 3
sell day 5: buy days 3..4     cheapest 4  -> 5 - 4 = 1
sell day 6: buy days 4..5     cheapest 5  -> 8 - 5 = 3
sell day 7: buy days 5..6     cheapest 5  -> 3 - 5 = -2
answer 5
```

**Why this example?** It is the first sample. Written this way, by sell day, the pattern jumps out: for each sell day we only need the **cheapest** allowed buy day.

Let's write down what we notice:

- For a fixed sell day `j`, the profit `p[j] − p[i]` is largest when `p[i]` is **smallest**.
- The allowed buy days for `j` are the **`k` days just before it**: `j − k .. j − 1` (cut at day 1).
- When `j` moves one day to the right, the block of buy days also moves one day: one day joins at the right, one day may leave at the left.
- So the question "cheapest buy day for every `j`" is a **sliding window minimum**.

### Brute force

Try every sell day `j`, and for each one scan the `k` buy days before it.

```python
def best_trade(p, k):
    best = None
    for j in range(1, len(p)):
        for i in range(max(0, j - k), j):
            if best is None or p[j] - p[i] > best:
                best = p[j] - p[i]
    return best
```

This is **`O(n · k)`**. For `n = 10^5` and `k = 5 · 10^4` that is about `3.75 · 10^9` steps: too slow in every language. Our anti tests are made exactly like that. The brute force is still useful: it is short and clearly correct, so we use it to check the fast solution on small inputs.

Note that `best` starts as "nothing yet" (`None`), not 0. We come back to this below.

What could be faster than `O(n · k)`? Let's go through the usual boxes:

- `O(n log n)` with **sorting**: sorting breaks the order of the days, and the order decides which pairs are allowed. Not directly useful.
- `O(n log n)` with a **heap** of the last `k` prices: possible. Push each day, and when the cheapest one on top is older than `j − k`, pop it and look again. That works, but needs a heap and an extra `log`.
- `O(n)` with a **running minimum** of all earlier days: that is the classic "buy low, sell high" with no time limit. Here it fails, because the overall cheapest day may be too old.
- `O(n)` with a **monotonic deque**: the lesson's sliding window minimum. Each day enters and leaves once.

> **Note:** The running minimum is the trap to watch out for. In the first sample it would pair day 1 (price 1) with day 6 (price 8) and print 7. The khoya would wait 5 days, so this pair is not allowed. Whenever a problem says "within `k`", ask yourself: which old values must I forget, and when?

**Wrong turn.** A natural first try: keep the minimum of the last `k` prices in one variable, `low`. When a new day arrives, `low = min(low, new price)`. When a day leaves the window... we need to remove it from `low`. If the leaving day was the minimum, what is the new minimum? One variable does not remember the second smallest, or the third. We would have to scan the window again, and we are back at `O(n · k)`. **Lesson: a single "best so far" cannot forget. When old values must leave, we need to keep a few candidates in order, so that the next best is ready when the best one leaves.**

### Optimal

Which candidates do we need to keep? Look at two buy days `x < y` that are both in the window, with `p[x] ≥ p[y]`. Day `y` is **newer** (it stays in the window longer) and **not more expensive**. For every future sell day that can use `x`, it can also use `y`, and `y` is at least as cheap. So `x` will never again be the cheapest choice. We can throw it away for good.

After throwing away all such useless days, the days we keep have **rising prices** from oldest to newest. The oldest kept day is the cheapest. That is exactly the deque of the lesson:

- the deque holds **day indices**, oldest at the front, newest at the back;
- their prices **rise** from front to back;
- the **front** is the cheapest allowed buy day.

For each sell day `j` (from the second day on), in this order:

1. **Add day `j − 1`** as a possible buy day. Before pushing it at the back, pop from the back every day whose price is `≥ p[j − 1]`: those days are older and not cheaper, so useless.
2. **Remove days that are too old.** Pop from the front while the front index is `< j − k`. The khoya bought then would spoil before day `j`.
3. **Read the answer for `j`.** The front is the cheapest allowed buy, so the best trade ending on day `j` is `p[j] − p[front]`.
4. Update the overall best.

Why is day `j − 1` added at the start of step `j`, and not day `j`? Because the buy day must be **strictly before** the sell day. If we pushed day `j` itself, the front could be day `j`, giving the "trade" buy and sell on the same day with profit 0. For a season of falling prices that would print 0 instead of a loss.

Here is the first sample, `p = 1 6 4 7 5 8 3` and `k = 2`, with indices from 0 (day `d` in the story is index `d − 1` in the code). The deque is written front to back as indices, with prices in brackets.

```text
j  push j-1   pop back       too old (< j-k)   deque after        buy  profit  best
1  0 (1)      -              -                 0(1)               1    5       5
2  1 (6)      -              -                 0(1) 1(6)          1    3       5
3  2 (4)      1 (6)          -                 0(1) 2(4)  -> pop 0 (0 < 1)
                                               2(4)               4    3       5
4  3 (7)      -              -                 2(4) 3(7)          4    1       5
5  4 (5)      3 (7)          2 (2 < 3)         4(5)               5    3       5
6  5 (8)      -              -                 4(5) 5(8)          5    -2      5
```

The answer is 5. Notice row `j = 3`: the cheap index 0 leaves at the front because it is too old, and at the same time index 1 left at the back because index 2 is cheaper. A deque works at **both ends**, and here we see both ends working in the same step.

Notice row `j = 5`: index 2 (price 4) is still the cheapest of all days so far after index 0, but it is too old for `j = 5` (`2 < 5 − 2 = 3`), so it leaves. The cheapest **allowed** day is index 4 with price 5.

Now let's check the second sample by hand, because it has the traps.

- Season 1: `9 7 4 2` with `k = 1`. Every step has exactly one allowed buy day, the day before. The profits are -2, -3 and -2. The best is **-2**. If we had started `best` at 0, we would print 0.
- Season 2: `4 4 4 4 4` with `k = 3`. When we push a day, the back has the same price, `4 ≥ 4`, so it is popped: the deque always holds just the newest day. Every profit is 0. The answer is **0**.
- Season 3: `3 10` with `k = 1`: one pair, **7**.

Why pop on `≥` and not only on `>`? Both are correct here. With `≥`, an older day with the same price is popped, and the newer one stays; this keeps the deque shorter. With `>`, both stay, and the front is the older one; it leaves the window first, and then the newer one with the same price takes over. Either way the front price is the cheapest allowed price. We use `≥` because it keeps fewer elements.

**Why is the front always the cheapest allowed day?** Let's say clearly what the deque promises after step 2 of sell day `j`, and check that each step keeps the promise. The promise has three parts:

1. Every index in the deque is an allowed buy day for `j`: it lies in `j − k .. j − 1`.
2. Prices rise strictly from front to back.
3. Every allowed buy day that is **not** in the deque has a newer day in the deque that is not more expensive.

Part 3 is the important one: a day we threw away always has a "replacement" that is newer and at least as cheap, so throwing it away never lost the minimum. Now the steps. Popping from the back removes a day `x` only because the new day `j − 1` is newer and `p[j − 1] ≤ p[x]`; that new day is the replacement, so part 3 holds. After the pops, every price left in the deque is `< p[j − 1]`, so pushing `j − 1` at the back keeps part 2. Popping from the front removes only days older than `j − k`, which are no longer allowed, so part 1 holds, and they do not matter for part 3 either. A replacement is always newer than the day it replaces, so a replacement never leaves the window before the day it replaced. With all three parts, the cheapest allowed day is either in the deque or has an equally cheap replacement in it, and inside the deque the front has the smallest price. So the front price is the cheapest allowed price.

This kind of argument, "what stays true after every step", is called an **invariant**. It is worth writing down for every deque problem, because the code is tiny and the mistakes hide in the order of the steps, not in the syntax.

**A second wrong turn.** Some learners try to fix the running minimum like this: "keep the minimum of all earlier days, and if its day is too old, reset the minimum to the price of day `j − 1`". Try `p = 1 3 2 9` with `k = 2`. At sell day 4 (price 9) the overall minimum is day 1, too old, so the reset gives day 3 with price 2: profit 7. That happens to be right. Now try `p = 1 2 5 9` with `k = 2`: at sell day 4 the reset again takes day 3, price 5, profit 4. But day 2 (price 2) is also allowed and gives 7. The reset jumped to the newest day and skipped a cheaper allowed day in the middle. **Lesson: when the best value leaves, the next best can be anywhere in the window. Only a structure that keeps the candidates in order can hand it over at once.**

**How many steps?** Every day is pushed once. Every day is popped at most once, either from the back (useless) or from the front (too old). So the total work for a season of `n` days is at most about `2n` pushes and pops plus `n` reads: **`O(n)`**. Over all seasons it is `O(10^5)`.

Pseudocode:

```text
for each season:
    deque = empty
    best = none
    for j = 1 .. n - 1:
        while deque not empty and p[back] >= p[j - 1]: pop back
        push j - 1 at the back
        while front < j - k: pop front
        profit = p[j] - p[front]
        best = profit if best is none, else max(best, profit)
    print best
```

The deque is never empty when we read the front: we have just pushed `j − 1`, and `j − 1 ≥ j − k` because `k ≥ 1`, so index `j − 1` is never too old.

## Writing The Solution

If the examples and the pseudocode are done, the code is short. Some sanity checks before we write:

- Does the loop over sell days start at the **second** day (`j = 1` with indices from 0)? Yes; day 1 can never be a sell day.
- Is the buy day pushed **before** the front check, and is it day `j − 1`, not `j`? Yes.
- Is the "too old" test `front < j − k`, so that index `j − k` itself stays? Yes: `j − (j − k) = k`, which is allowed.
- Does `best` start as "no trade yet" and not as 0? Yes. In C++, Java and C we start it at the smallest `int`; the first real profit always replaces it.
- Is the deque **emptied for every season**? Yes. Each call of `bestTrade` makes its own deque. A global deque that is never cleared keeps indices from the last season.

In C++, Java, C and JavaScript we use an **`int[]` deque with `head` and `tail`**, as in the lesson: `dq[head .. tail − 1]` is the deque. Push at the back is `dq[tail++] = i`, pop from the back is `tail--`, pop from the front is `head++`. Every index is pushed at most once, so an array of size `n` is enough and nothing is ever moved. In Python we use `collections.deque`, which pops at both ends in `O(1)`.

[[code-tabs]]

> **Note:** In C the reference keeps one buffer of size `10^5 + 5` for all seasons and passes it to `best_trade`. That is safe only because `head` and `tail` start at 0 in every call. Reusing memory is fine; reusing old contents is the bug.

## Testing / Reflection

Let's watch the first sample: for each sell day, the front of the deque, the profit and the best so far.

[[visual:khoya-trade-dry-run]]

### What is the time complexity?

For one season of `n` days, every index is pushed once and popped at most once, so the time complexity is **`O(n)`**. Over all seasons, it is linear in the total number of days, about `10^5` simple steps.

```text
method              n = 10^5, k = 5 * 10^4
scan the window     about 3.75 * 10^9 steps
heap of prices      about 1.7 * 10^6 steps
monotonic deque     about 3 * 10^5 steps
```

### What is the space complexity?

`O(n)` for the deque in the worst case: when prices rise every day, nothing is popped from the back, and the deque holds up to `k` days.

### Interesting observations

- Without the limit `k` (or with `k = n − 1`), the deque is overkill: the cheapest of all earlier days is a running minimum. The window is what forces us to forget old days, and forgetting is what the deque is for.
- The deque never holds more than `k` indices, because anything older than `j − k` leaves at the front.
- The best trade does not always use the cheapest day of the whole season. In the first sample day 5 has price 5 and day 1 has price 1, but day 1 is useful only for days 2 and 3.
- The same structure answers "most expensive sell day within `k` days after each buy day": walk from the right with a deque of falling prices. Both views give the same answer.
- If we also wanted the pair of days, we would store the front index along with the profit when `best` improves.
- Prices that only rise are the worst case for the deque's size (nothing is popped at the back), and prices that only fall are the best case (the deque always holds one day). Both are still `O(n)` in time; only the memory in use changes.
- A quick sanity check on any output: the answer can never be smaller than the best neighbour trade, `max(p[j] − p[j − 1])`, because every neighbour pair is allowed for every `k ≥ 1`.
- The answer for each sell day is a separate small question ("cheapest of the last `k`"), and the final answer is the max of those. Many window problems have this shape: a window query per position, then one max or sum over positions.

### Common mistakes

- Starting `best` at 0. A season of falling prices must print a negative number.
- Using a window of `k + 1` days (popping only when `front < j − k − 1`). The khoya would wait one day too long.
- Pushing day `j` before reading the front. Then the same day can be both the buy and the sell day.
- Using one deque for all seasons and never clearing it. Indices from the last season are read as buy days of the new one.
- Using `if` instead of `while` when popping from the back: one push can make many old days useless at once.
- A running minimum over all earlier days: correct only when `k = n − 1`.
- Scanning the whole window for every sell day: correct, but `O(n · k)`.

How sure can we be? A **stress test**: thousands of random seasons with `n` up to 12, prices from 1 to 5 (to get many equal prices) and every `k` from 1 to `n − 1`, comparing the deque answer with the brute force. The `k + 1` bug and the "start at 0" bug show up within a few seasons.

### Edge cases our tests check

Two days with a gain, a loss and no change; the largest gain and loss (99999 and -99999); prices that only fall, with and without a time limit; `k = 1`; a cheap first day that helps only the next `k` days; all equal prices; the same prices with `k = 1` and `k = 2`; several seasons in one file; a cheap day that leaves the window at the end; `10^5` days with `k` close to `10^5`, where scanning the window runs out of time.

### Interview follow-ups

- "Print the two days as well." Keep the front index when the best profit improves; on ties, decide whether the earliest or latest pair is wanted, and update on `>` or `≥` accordingly.
- "The khoya must wait **at least** `s` days and at most `k` days." Then the buy days for `j` are `j − k .. j − s`. Push day `j − s` (instead of `j − 1`) at step `j`; the rest stays the same.
- "He may make up to two trades that do not overlap." Compute, for each day, the best trade ending on or before it (a prefix maximum of our per-day profits) and the best trade starting on or after it (the mirror walk from the right), then combine the two at every split point.
- "Prices arrive one by one, live, and we must print the best trade so far after each day." Our loop already works online: it only looks at days up to `j`.
- "Each kilo bought must be sold, but he can buy any amount on several days." Then it is a different problem (a sum of profits, not a max), and the window would hold quantities too. Ask before you code.
- "What if `k` changes from day to day?" If each sell day `j` has its own oldest allowed buy day `L[j]`, and `L[j]` never goes backwards as `j` grows, the same deque works: pop the front while it is `< L[j]`. If `L[j]` can jump back, the deque breaks, and you need a range-minimum structure instead.

**Reflection links a new idea to an old one: "buy low, sell high" with no limit keeps one running minimum, but as soon as old days must be forgotten, one number is not enough, and the deque of rising prices keeps exactly the days that can still become the cheapest.**
