## Problem

**Choose jobs of exactly L days with at least g idle days between them so that the profit is largest.**

```text
Input         Output
6 2 1 3       22
5 6 1 2 9 8
```

Days 1-2 earn 5 + 6 - 3 = 8 and days 5-6 earn 9 + 8 - 3 = 14. Days 3 and 4 stay idle, which is more than the 1 needed.

## Understand The Problem

- A job is exactly `L` days in a row.
- Each job pays `c` once for moving the machine.
- At least `g` idle days separate two jobs.

> **Note:** Taking no job is allowed, so the answer is never negative.

## Coming Up With The Solution

### Example 1: a tempting job that blocks two good ones

Take earn 4, 4, 5, 4, 4 with L 2, g 1 and c 0. The job on days 2-3 earns 9 but leaves only days 5 onwards, too short. Jobs on days 1-2 and 4-5 earn 8 + 8 = 16.

**Why this example?** The best single job is not part of the best plan.

### Brute force

On each day, either start a job or wait, and try all of it. That is exponential in n.

### Optimal

Let `best[i]` be the profit from the first `i` days. Day `i` is either unused, giving `best[i-1]`, or the end of a job. That job earns the last `L` values, minus `c`, and the earlier jobs must end by day `i - L - g`. Prefix sums give the value of a job in one subtraction.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:harvester-rentals-with-idle-da-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the gap, or forgetting that a job can be skipped completely.

**When a chosen block forces a rest, look back past the block and the rest.**
