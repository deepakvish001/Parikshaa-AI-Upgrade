## Problem

**For each target rank, find the fewest further lots the team must close.**

```text
Input        Output
3 3 3        0 2 -1
1 10 20 40
8 5 30
2 60
2 30
4 200
4 2 1
```

The team is below three rivals. One more lot gives 2 lots with penalty 35, which passes only the rivals with fewer or slower lots. Two more lots give 3 lots and rank 2.

## Understand The Problem

- The penalty adds the closing minute of each lot, not its length.
- A full tie with a rival is good for you.
- A lot that ends after minute `e` does not count.

> **Note:** Each target is a separate question, so compute one table and reuse it.

## Coming Up With The Solution

### Example 1: two short lots and one long lot

Take s = 0, p = 0, t = 0, e = 20 and lots 9, 2, 3. For k = 0 the score is (0, 0). For k = 1 it is (1, 2), for k = 2 it is (2, 7), and for k = 3 it is (3, 21), since the lots close at 2, 5 and 14. A rival at (2, 8) is above you for k = 0 and k = 1, and below you from k = 2 on.

**Why this example?** It shows how the score changes with k and where a rival is passed.

### Brute force

For each target add lots one at a time and count all rivals each time. With 20000 targets, lots and rivals this is about 8 · 10^12 steps.

### Optimal

For a fixed number `k`, the `k` shortest lots in increasing order close earliest, so they give the smallest penalty and fit the limit if any choice does. A larger `k` always ranks higher because the lot count is compared first. So the rank as a function of `k` never gets worse. Sort the rivals by lots, then penalty, and find each rank by binary search. Each target then finds the first good `k` by binary search.

## Writing The Solution

Read the input, call `lotsNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lots-needed-for-target-rank-run]]

The time complexity is O((n + m) log(n + m) + q log n) and the extra space is O(n + m).

Common mistake: adding the lot's length to the penalty. The penalty adds the clock minute at which the lot closes.

**When the score is a count and a time sum, shortest first gives the best result for every count.**
