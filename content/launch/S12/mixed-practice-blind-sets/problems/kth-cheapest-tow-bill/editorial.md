## Problem

**Find the `k`-th smallest value of length times total weight over all groups of neighbouring barges.**

```text
Input   Output
3 4     6
3 1 2
```

The six bills of `3 1 2` sorted are 1, 2, 3, 6, 8, 18, and the fourth is 6.

## Understand The Problem

- One entry per group, so equal bills count several times.
- All weights are positive, so a group inside another group is cheaper.
- The list can have about 1.8 billion entries.

> **Note:** The bill is not the sum: a long group of light barges can cost more than one heavy barge.

## Coming Up With The Solution

### Example 1: counting under a limit

Take weights `2 1` and limit 5. Ending at the first barge, the group of that barge costs 2. Ending at the second, its own bill is 1, and the pair costs 2 times 3, which is 6. So two bills are at most 5.

**Why this example?** Counting under a limit is much easier than listing, and it is all that binary search needs.

### Brute force

Make all `n(n+1)/2` bills and sort them. For 60000 barges that is billions of numbers, too much time and memory.

### Optimal

Let `count(X)` be the number of bills that are at most `X`. The answer is the smallest `X` with `count(X)` at least `k`. For a fixed right end, the bill falls as the left end moves right, so the good left ends form one block at the end. When the right end moves on, every bill grows, so the left boundary never goes back. That gives `count(X)` in one pass, and binary search over `X` needs about 46 passes.

## Writing The Solution

Read the input, call `kthBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-cheapest-tow-bill-run]]

The time complexity is O(n log(answer)) and the extra space is O(n).

Common mistake: multiplying length and weight in 32 bits, or capping the search at the total weight.

**For the k-th value, count how many are at most X and search X.**
