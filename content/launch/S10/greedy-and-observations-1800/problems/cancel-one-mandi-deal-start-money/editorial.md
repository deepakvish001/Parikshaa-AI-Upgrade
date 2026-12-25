## Problem

**Find the smallest starting money that lets her finish all deals but at most one.**

```text
Input   Output
3       4
10 -8
4 3
6 -1
```

She cancels the deal (10, -8). Then she does (4, +3) and (6, -1): starting with 4 is enough, and cancelling another deal needs more.

## Understand The Problem

- A deal can start only if the purse holds `need`.
- The purse changes by `gain` after the deal, and it never goes below zero.
- At most one deal may be cancelled.

> **Note:** Cancelling never hurts, because a deal at the very end can be dropped without raising any earlier requirement.

## Coming Up With The Solution

### Example 1: a day with two losses

Deals (5, +2), (9, -7), (8, -1). The gain goes first. Of the losses, need + gain is 2 and 7, so (8, -1) goes before (9, -7). The requirements are 5, 8 - 2 = 6 and 9 - 1 = 8. So 8 without cancelling. Cancel (9, -7): the values are 5 and 6, so 6.

**Why this example?** It shows that only the values after the cancelled deal move.

### Brute force

Try every cancelled deal and every order. With 30000 deals there are far too many orders, and even replaying one sorted order per cancellation is 900 million steps.

### Optimal

Do the gaining deals first, smallest need first: each one only makes the next easier. Do the losing deals after them, largest `need + gain` first, because swapping two neighbours shows that the one which leaves more room must go first. Dropping a deal keeps this order. Let `wants[j]` be `need` minus the money gained before deal `j`. The answer for a full day is the largest of these and 0. Without deal `j`, values before it stay, and values after it rise by `gain[j]`. A suffix maximum and a running prefix maximum give each case in O(1).

## Writing The Solution

Read the input, call `leastStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cancel-one-mandi-deal-start-mo-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: cancelling the deal with the biggest need or biggest loss. The deal that decides the maximum may be a different one.

**Sort once by the exchange rule, then price every removal with prefix and suffix maxima.**
