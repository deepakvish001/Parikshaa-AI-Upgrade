## Problem

**For each new length x, find the earliest minute by which it can be finished without making any old lot late.**

```text
Input     Output
3 3       1 2 15
2 4 3
10 7 20
1 2 9
```

In cut-off order the old lots have spare times 3, 4 and 11. A lot of 9 minutes can only go behind the second lot, since the first two cannot wait 9 minutes. It ends at 4 + 2 + 9 = 15.

## Understand The Problem

- The team chooses the order, so the old lots are safe exactly when the cut-off order works.
- A promise is a finishing minute, not a cut-off of the lot.
- The questions do not affect each other.

> **Note:** If the old lots already fail, every answer is -1.

## Coming Up With The Solution

### Example 1: a gap that only opens late

Take old lots of 2 minutes with cut-offs 4 and 20. Spare times are 2 and 16. A new lot of 2 goes first and ends at 2. A new lot of 3 cannot wait in front of the first, so it goes after it and ends at 5.

**Why this example?** It shows that the best place moves back as the new lot grows.

### Brute force

For each question try all places and run all lots each time. That is q · n · n, about 2.7 · 10^13 steps.

### Optimal

Sort the old lots by cut-off; this order has the least lateness. A lot of length `x` placed after `k` lots leaves those `k` alone and delays all later ones by `x`. It is allowed when the smallest spare time of positions `k` onward is at least `x`. The earliest finish is the smallest such `k`. The suffix minima only grow to the right, so binary search gives `k`, and the answer is the time of the first `k` lots plus `x`.

## Writing The Solution

Read the input, call `promiseTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:promise-minute-for-walk-in-lot-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: checking only the next lot. A lot far behind may have less spare time.

**One suffix minimum answers any question about pushing a block of work in.**
