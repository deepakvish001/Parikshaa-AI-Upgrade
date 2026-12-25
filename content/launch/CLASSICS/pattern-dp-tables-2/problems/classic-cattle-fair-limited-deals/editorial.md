## Problem

**Find the largest total profit from at most `k` buy-then-sell deals, holding one goat at a time.**

```text
Input               Output
6 2                 130
20 70 30 40 10 90
```

Buying at 20 and selling at 70 earns 50. Buying at 10 and selling at 90 earns 80. Two deals give 130.

## Understand The Problem

- A deal is one buy and one later sell. Deals never overlap.
- `k` is a limit, not a target. Doing nothing earns 0.
- `k` may be as large as 10^9, far more than the days allow.

> **Note:** Because `k` can be huge, the first line of the solution should shrink it.

## Coming Up With The Solution

### Example 1: a dip in the middle of a rise

Take prices 10, 50, 40, 90 with one deal. The two climbs are 40 and 50. With one deal, buy at 10 and sell at 90 for 80, riding over the dip. With two deals, take both climbs for 90.

**Why this example?** It shows that the answer is not just the biggest climbs. The limit decides whether two climbs should be joined.

### Brute force

For each day and deal count, try every later day to sell. That is O(n² · k), billions of steps at 3000 days.

### Optimal

Go day by day. For each deal count j, `hold[j]` is the best money while you own a goat bought in deal j, and `free[j]` is the best money after at most j finished deals. Buying turns `free[j-1]` into `hold[j]`. Selling turns `hold[j]` into `free[j]`. Each deal needs two days, so set `k` to at most `n/2`. The work is then O(n · n/2).

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-cattle-fair-limited-de-run]]

The time complexity is O(n · min(k, n/2)) and the extra space is O(min(k, n/2)).

Common mistake: building an array of size `k` straight from the input. With `k` equal to 10^9 it runs out of memory.

**Count the deals, track holding or free, and never let k exceed half the days.**
