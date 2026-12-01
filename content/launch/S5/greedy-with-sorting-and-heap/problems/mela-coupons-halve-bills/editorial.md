## Problem

**A family has `n` bills and `k` coupons. One coupon halves one bill, rounding down, and coupons may be stacked on the same bill. Print the smallest total the family can pay.**

```text
Input      Output
1          19
3 3
10 7 30
```

The first coupon goes on 30, which becomes 15. The second goes on 15, the same bill again, which becomes 7. The third goes on 10, which becomes 5. The bills are now 5, 7 and 7, and the total is 19. Putting one coupon on each bill would leave `5 + 3 + 15 = 23`.

## Understand The Problem

Let's not jump to code. A heap problem often looks like a sorting problem at first, and the difference hides in one small word of the statement. Here that word is "stacked". If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask: "can one bill take more than one coupon?" Here the answer is yes, and it turns a one-time sort into a repeated choice that needs a heap.

Let's break the statement into its **key parts**:

- There are **`n` bills** and **`k` coupons**.
- A coupon turns a bill of `x` into **`x / 2` rounded down**. In code: `x // 2` in Python, `x / 2` on integers in C, C++, Java, and `Math.floor(x / 2)` in JavaScript.
- Coupons **stack**: a bill can get 2, 3 or more coupons, one after another.
- A bill of **0 stays 0**, so a coupon on it is wasted.
- We **may leave coupons unused**.
- We want the **smallest total** of the bills.
- `t` families, each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def least_total(prices, k):
    # prices[i]: the i-th bill in rupees
    # k:         the number of coupons
    # return:    the smallest total to pay
    ...
```

We don't know the body yet. But we know it gets one family and returns one number.

### Questions about the input

- How many bills? **1 to `10^5`**, and `10^5` over the whole file.
- How many coupons? **0 to `10^5`**, and `10^5` over the whole file. **0 is possible.**
- Can `k` be bigger than `n`? **Yes.** Then some bill must get more than one coupon, or some coupons stay unused.
- Are the bills sorted? **No.** Can two bills be equal? **Yes.**
- How big is a bill? **1 to `10^9`** rupees.

### Questions about a coupon

- How much does a coupon save on a bill of `x`? **`x - x / 2`**, which is `x / 2` rounded **up**. On 30 it saves 15; on 7 it saves 4; on 1 it saves 1; on 0 it saves nothing.
- Does a second coupon on the same bill save as much as the first? **No, never more.** On 30: the first saves 15, the second saves 8, the third saves 4.
- Does the order of using coupons matter for the final bills? **No.** Only how many coupons each bill gets matters: a bill `x` with `c` coupons becomes `x` shifted right by `c`, `x >> c`.

### Questions about the output

- At least 0 (all bills can reach 0), at most the plain sum.
- The plain sum of `10^5` bills of `10^9` is `10^14`, far past `2147483647`. **Use 64 bits.**
- Is there always an answer? **Yes.**

> **Note:** Questions are short but important; if one answer changes, the solution changes. If a bill could take only one coupon, a single sort would solve it: halve the `k` biggest bills. Stacking is what changes the problem.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 0:  5 9        ->  14
```

**Why this example?** With no coupons the answer is the plain sum. Our loop must run zero times and still add the bills.

```text
k = 5:  7          ->  0
```

**Why this example?** One bill, many coupons. 7 becomes 3, then 1, then 0. After 3 coupons the bill is 0, and the last 2 coupons save nothing. Our code must not loop forever or crash when the biggest bill is 0.

```text
k = 2:  9 9        ->  8
```

**Why this example?** Rounding down. Each 9 becomes 4, not 4.5 and not 5. A code that rounds up prints 10.

```text
k = 3:  100 3 3 3  ->  21
```

**Why this example?** One giant bill and three small ones. All three coupons go on the giant bill: 100, 50, 25, 12. The total is `12 + 3 + 3 + 3 = 21`. One coupon on each of the three biggest bills gives `50 + 1 + 1 + 3 = 55`. This is the case that breaks "sort once".

We will use the first sample, bills `10 7 30` with 3 coupons, for the hand runs. It is small, and the same bill gets 2 coupons in it, which is the heart of the problem.

Some observations:

- A coupon saves **`x - x / 2`**, which grows with `x`. **A bigger bill always gives a bigger saving** (or an equal one).
- On one bill, the savings of the coupons **never grow**: 15, 8, 4, 2, 1, 1, 0 for a bill of 30.
- So after a coupon, the bill can still be the biggest. We cannot decide everything with one sort.
- The final bills depend only on **how many coupons each bill gets**.

### Brute force

Let's start from index 0, as on paper. The brute force tries every way to share the coupons: bill 1 gets `c1` coupons, bill 2 gets `c2`, and so on, with `c1 + c2 + ... ≤ k`. A bill `x` with `c` coupons costs `x >> c`. We can try the shares with a small table:

```python
@lru_cache(maxsize=None)
def best(i, left):
    # the smallest total of bills i, i + 1, ... using at most `left` coupons
    if i == n:
        return 0
    res = None
    for c in range(left + 1):
        v = (prices[i] >> c) + best(i + 1, left - c)
        if res is None or v < res:
            res = v
    return res
```

Let's fill a few values by hand for the first sample, bills `10 7 30`, 3 coupons. For the last bill alone, `best(2, left)` is `30 >> left`: 30, 15, 7, 3 for `left` = 0, 1, 2, 3. For the last two bills, with 3 coupons:

```text
7 gets 0, 30 gets 3:   7 + 3  = 10
7 gets 1, 30 gets 2:   3 + 7  = 10
7 gets 2, 30 gets 1:   1 + 15 = 16
7 gets 3, 30 gets 0:   0 + 30 = 30
best(1, 3) = 10
```

And for all three bills, with 3 coupons, the best split is: 10 gets 1, and the last two bills share 2 coupons in the best way, `best(1, 2)`. `best(1, 2)` is `min(7 + 7, 3 + 15, 1 + 30) = 14`. So `5 + 14 = 19`. Other splits give more: 10 gets 0 gives `10 + best(1, 3) = 20`. The answer is 19.

This is our `solutions/brute.py`. It is correct, but each bill tries every number of coupons up to `k`: about `n · k^2` steps. For `10^5` bills and `10^5` coupons that is `10^15`, hopeless.

Let's look at the **complexity boxes**:

- `O(n log n)`: one sort. Not enough on its own, because a bill can stay the biggest after a coupon.
- `O(k log n)`: `k` choices, each `O(log n)`. That is a heap: "give me the biggest bill" again and again.
- `O(n · k^2)`: what we have.

> **Note:** Don't decide yet which observation will help; look at all of them. Two of them together, "a bigger bill gives a bigger saving" and "the savings on one bill never grow", are the whole proof of the greedy.

### Optimal

Let's try the most natural greedy first.

**Wrong turn: "sort the bills, and halve each of the `k` biggest once".** Run it on `100 3 3 3` with 3 coupons: 100 becomes 50, two of the 3s become 1, and the total is 55. **But this is a wrong answer!** The answer is 21. After its first coupon, the 100 became 50, which is still far bigger than 3. The second coupon saves 25 on it, but only 2 on a 3. The lesson for our toolbox: **when a choice changes the item, the "biggest" must be found again after every choice.**

So let's give the coupons **one at a time**, each to the biggest bill **at that moment**. That needs "take the biggest" and "put back the smaller value", again and again: a **max-heap**.

Why is this right? Let's use an exchange argument, in two steps.

**Step 1: write each bill as a list of savings.** A bill `x` gives the savings `s1 ≥ s2 ≥ s3 ≥ ...`: the first coupon saves `s1`, the second `s2`, and so on. For 30 the list is 15, 8, 4, 2, 1, 0. Every list is **non-increasing**, because a coupon saves `y - y / 2` on the current value `y`, and `y` only shrinks. Any plan picks, from each list, a **prefix**: the first `c` savings of that bill. The total saving is the sum of all picked values, and the answer is the plain sum minus the total saving.

**Step 2: the greedy picks the `k` largest values of all lists together.** Each time, the next value of every list is its largest unpicked value (lists are non-increasing). The biggest bill has the biggest next saving, because `y - y / 2` grows with `y`. So each coupon takes the **largest value still available anywhere**. Taking the `k` largest values is the best any plan can do, and since each list is non-increasing, the `k` largest values always form prefixes, so the greedy's choice is a real plan.

Suppose some plan gives a coupon to a smaller bill `y` while the bigger bill `x` (with `x ≥ y`) has its next coupon unused. Move that coupon from `y` to `x`. The saving changes from `y - y / 2` to `x - x / 2`, which is at least as big. Repeat until the plan matches the greedy. The total never goes up.

A **recap**:

1. Put all bills in a max-heap.
2. Repeat `k` times: pop the biggest bill `x`; if it is 0, stop; else push `x / 2`.
3. The answer is the sum of the heap, in 64 bits.

Here is the pseudocode:

```text
heap = max-heap of all bills
repeat k times:
    big = top of heap
    if big == 0: stop
    pop big, push big / 2
return sum of heap
```

Let's run it by hand on the first sample, from the start. The heap holds `{30, 10, 7}`.

```text
coupon 1:  pick 30   push 15   heap {15, 10, 7}   saved 15
coupon 2:  pick 15   push 7    heap {10, 7, 7}    saved 8
coupon 3:  pick 10   push 5    heap {7, 7, 5}     saved 5
answer: 7 + 7 + 5 = 19
```

That is 19, the same as the table. Notice coupon 2: it went on the **same** bill as coupon 1, because 15 was still the biggest. That is the move "sort once" can never make.

Now the giant bill, `100 3 3 3` with 3 coupons:

```text
coupon 1:  pick 100  push 50   heap {50, 3, 3, 3}
coupon 2:  pick 50   push 25   heap {25, 3, 3, 3}
coupon 3:  pick 25   push 12   heap {12, 3, 3, 3}
answer: 12 + 3 + 3 + 3 = 21
```

And one bill of 7 with 5 coupons:

```text
coupon 1:  pick 7    push 3    heap {3}
coupon 2:  pick 3    push 1    heap {1}
coupon 3:  pick 1    push 0    heap {0}
coupon 4:  top is 0: stop
answer: 0
```

**Remaining problem #1: rounding.** Halving rounds **down**: `7 / 2 = 3` in integer division. A code that writes `(x + 1) / 2` rounds up and pays 1 rupee too much on every odd bill.

**Remaining problem #2: the stop at 0.** If every bill is 0, the next coupon saves nothing. Stopping is only a speed-up here (halving 0 gives 0), but it also keeps a loop over a huge `k` short.

**Remaining problem #3: the size of the total.** Add the bills in a 64-bit variable. `3 · 10^9` already does not fit in an `int`.

**Remaining problem #4: Python and Java heaps.** Python's `heapq` and Java's `PriorityQueue` are **min-heaps**. In Python we push `-x`; in Java we pass `Collections.reverseOrder()`. C++'s `priority_queue` is a max-heap already. C and JavaScript need a small hand-written heap.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the heap a **max-heap**? Yes, in every language.
- Do we push back **`x / 2` rounded down**? Yes.
- Do we use **at most `k`** coupons and stop when the top is 0? Yes.
- Does `k = 0` work? Yes: the loop runs zero times.
- Is the total **64-bit**? Yes.
- Do we build a fresh heap for every family? Yes: it lives inside the function.

[[code-tabs]]

> **Note:** See how short the loop is: pop, halve, push. The real work was the proof: savings on one bill never grow, and a bigger bill saves more. When both facts hold, "take the best one now, again and again" is exactly right.

> **Note:** When you are unsure about a heap greedy, write the small table from the brute force and compare on a few thousand tiny families. If "sort once" were your idea, the very first family with one big bill would show you the flaw.

## Testing / Reflection

Let's watch the code on the first sample. Each coupon picks the biggest bill in the heap, halves it, and pushes it back.

[[visual:coupons-dry-run]]

### What is the time complexity?

Building the heap costs `O(n)` (`heapify`) or `O(n log n)` (pushing one by one). Each coupon is one pop and one push: `O(log n)`. The time complexity is `O(n + k log n)` per family, and the sums of `n` and `k` over the file are each at most `10^5`: a few million steps.

There is another limit on the work: a bill of `10^9` reaches 0 after 30 coupons. So at most `30 · n` coupons ever do anything, and the stop at 0 cuts the loop there.

### What is the space complexity?

The heap holds exactly `n` values: `O(n)`. We never need more, because every pop is followed by one push.

### Interesting observations

- The heap is the right tool exactly because the chosen item **changes and goes back**. With one coupon per bill, a sort would be enough.
- The savings list of a bill, 15, 8, 4, 2, 1 for 30, is **non-increasing**. That one property is what makes "best now" also "best overall". If a second coupon could save more than the first, the greedy would break.
- The answer depends only on how many coupons each bill gets, `x >> c`, not on the order of use. The greedy chooses the counts one coupon at a time.
- This is the same pattern as many "apply an operation `k` times" problems: each step, the heap gives the item where the operation helps most.
- Rounding down makes the savings slightly uneven: 7 saves 4 but 6 saves 3. The proof still works because `y - y / 2` never decreases as `y` grows.

### Common mistakes

- **One coupon per bill.** Sorting once and halving the `k` biggest bills misses stacking. Our `giant` tests put one huge bill among small ones.
- **Rounding up.** `(x + 1) / 2` makes every odd bill 1 rupee too big. Our `odd` tests use only odd bills.
- **An `int` total.** Three bills of `10^9` pass `2147483647`.
- **A min-heap by mistake.** Halving the smallest bill saves almost nothing.
- **Looping forever on 0.** Not a bug here (0 halves to 0), but a loop of `10^5` coupons on a heap of zeros wastes time; stop when the top is 0.
- **Using `double`.** `x / 2.0` gives 3.5 for 7, and the extra rounding step is one more place to slip; stay with integers.

### Edge cases our tests check

One bill with no coupon, a bill of 1 that becomes 0, `k = 0`, a total past `2147483647`, `10^5` coupons on one bill of `10^9`, a giant bill among small ones, odd bills, more coupons than needed so every bill reaches 0, equal bills, and `2000` small families in one file.

### Interview follow-ups

- "Each coupon takes off a fixed 10 rupees instead." Then every coupon saves the same, as long as the bill is at least 10; the order hardly matters, and a heap is overkill.
- "A coupon takes 10% off, rounding down." The saving still grows with the bill and shrinks on one bill, so the same max-heap works.
- "Each bill can take at most 2 coupons." Push each bill with a counter; when a bill has used 2, do not push it back.
- "Print which bill got each coupon." Store `(value, index)` in the heap and record the index of every pop.
- "`k` is up to `10^18`." Then simulate only until every bill is 0, at most `30 · n` coupons, and ignore the rest.

**Reflection links a new idea to an old one: a max-heap gives the best item again and again, and when each item's gains only shrink, "best now" is also "best overall"; it is the same "keep the best on top" idea as every heap greedy in this chapter.**
