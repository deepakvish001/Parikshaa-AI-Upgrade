## Problem

**For each period, find the shortest run of days inside it that shows every fault type of x.**

```text
Input         Output
6 4 7         3
3 0 4 1 2 4   3
1 6           3
2 6           -1
3 6
4 5
```

In days 1 to 6, days 1 to 3 show types 0, 1 and 2, so 3 days are enough.

## Understand The Problem

- A run is complete when the OR of its numbers contains every bit of `x`.
- The whole run has to lie between `l` and `r`.

> **Note:** The period is different in every query, but the best run for a fixed start day is always the same one.

## Coming Up With The Solution

### Example 1: a period whose first complete run is not the shortest

Take x = 3 and days 1, 0, 0, 2, 1. From day 1 the run ends at day 4, length 4. From day 4 it ends at day 5, length 2.

**Why this example?** The answer comes from a later start, not from the first day on which the period becomes complete.

### Brute force

Walk through each period and track the last day of each type. With 30000 long periods this is about a billion steps.

### Optimal

For a start `i`, let `end[i]` be the earliest day that completes the run. Compute it from right to left with the next day of each bit. A later start cannot finish earlier, so `end` never decreases. So the starts with `end[i] <= r` are all starts up to some border, found by binary search. Among starts from `l` to that border, take the smallest `end[i] - i + 1` with a sparse table. An empty range means `-1`.

## Writing The Solution

Read the input, call `shortestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-run-of-days-with-all-run]]

The time complexity is O(30 n + (n + q) log n) and the extra space is O(n log n).

Common mistake: taking the minimum over all starts in `l..r`, which may use a run that ends after `r`.

**A monotone end turns "fits inside r" into a prefix of starts.**
