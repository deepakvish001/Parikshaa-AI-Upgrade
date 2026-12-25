## Problem

**Cut the column into k blocks to make the summed distance of same-patrol pairs inside blocks as small as possible.**

```text
Input     Output
4 2       1
1 1 2 2
```

In the first sample two pairs are adjacent, one cut can break only one of them, so the total is 1.

## Understand The Problem

- A group is a run of neighbours in the column.
- A pair is loud only inside one group, and its noise is its distance.
- Exactly `k` groups, none empty. More groups never hurt.

> **Note:** The noise of a block is not the sum of anything per scout, so prefix sums do not give it.

## Coming Up With The Solution

### Example 1: one patrol, two groups

Take five scouts of one patrol. Two groups of sizes 2 and 3 make 1 and 1 + 1 + 2 = 4, total 5. Sizes 1 and 4 would make 10. So the even cut wins.

**Why this example?** A block grows much faster than its length, so balance matters, but patrols decide where.

### Brute force

Try every last cut for every end and group count. That is about 20 × 12000 × 6000 steps.

### Optimal

A pair adds its distance to every block that holds both ends. Sums of such non-negative pair weights satisfy the quadrangle inequality, so the best last cut never moves left as the end moves right. Solve the middle end by scanning its allowed cuts, then recurse left and right with the ranges narrowed. The block is kept as two pointers with, for each patrol, how many scouts it holds and the sum of their positions; one move updates the noise in constant time. The pointers travel O(n log n) per layer.

## Writing The Solution

Read the input, call `leastNoise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shouting-patrols-split-the-col-run]]

The time complexity is O(k · n · log n) and the extra space is O(n).

Common mistake: choosing cuts greedily, one at a time.

**Monotone best cuts plus a movable block cost give k n log n.**
