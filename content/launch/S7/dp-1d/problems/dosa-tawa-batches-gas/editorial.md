## Problem

**Split the line into batches of at most k neighbours so that the total of cleaning time plus slowest times is smallest.**

```text
Input       Output
5 3 4       20
2 9 8 3 3
```

Orders 2, 9, 8 share a batch of 4 + 9 = 13, and 3, 3 share one of 4 + 3 = 7. Together 20.

## Understand The Problem

- A batch is a stretch of the line with 1 to `k` orders.
- Its cost is `c` plus its largest `t`.
- The order of the line cannot change.

> **Note:** Filling every batch is not always best, because a slow order can be shared with another slow one.

## Coming Up With The Solution

### Example 1: two slow orders that do not fall in the same full batch

Take times 1, 8, 8, k = 2, c = 1. Full batches give (1,8) and (8): 9 + 9 = 18. The split (1) and (8,8) gives 2 + 9 = 11.

**Why this example?** It shows that the sizes must be chosen, not fixed.

### Brute force

Try each size for the first batch, then each size for the next, and so on. The splits double with each order, so only tiny lines finish.

### Optimal

The last batch holds the last `s` orders, with `s` from 1 to `k`. So `best[i]` is the smallest `best[i - s] + c + max`. Walk `s` upwards and update the maximum with one new time each step. With `k` at most 20 this is at most two million steps.

## Writing The Solution

Read the input, call `leastMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dosa-tawa-batches-gas-run]]

The time complexity is O(n · k) and the extra space is O(n).

Common mistake: filling each batch to `k`, or counting `c` only once.

**When a line is cut into groups, choose the last group.**
