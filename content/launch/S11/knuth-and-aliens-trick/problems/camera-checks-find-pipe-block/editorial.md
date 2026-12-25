## Problem

**Make a search plan of least weighted cost that never asks more than h questions.**

```text
Input      Output
4 2        26
10 1 1 1
```

Two questions can tell apart at most 4 joints, so with 4 joints every answer must be used. Each joint costs 2, and the bill is 26.

## Understand The Problem

- `w[i]` is how often joint `i` was blocked. A joint with `0` still has to be told apart from the others.
- The limit is for the worst case, not the average.
- With one joint the bill is `0`.

> **Note:** Without the limit a heavy joint gets a very short path and others get very long ones. The limit forbids that.

## Coming Up With The Solution

### Example 1: six joints with falling counts

Take counts 100, 50, 20, 5, 2, 1. With no tight limit the plan peels off joint 1, then joint 2, and so on, up to 5 questions deep. With `h = 3` some light joints must be grouped, so joint 1 cannot sit alone at the top.

**Why this example?** It shows that the depth limit really changes the best plan.

### Brute force

Try every first question for every block and every limit. That is hundreds of millions of steps for 600 joints.

### Optimal

The first question of block i..j splits it at some k. Every joint of the block pays 1 for it, so add the block's total. Both sides are solved with one question fewer. So build a table for 1 question, then 2, and so on up to h. A block longer than `2^d` is impossible in table d. Inside one table the best k of i..j lies between the best k of i..j-1 and of i+1..j, so each table costs O(n^2).

## Writing The Solution

Read the input, call `leastChecks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camera-checks-find-pipe-block-run]]

The time complexity is O(h n^2) and the extra space is O(n^2).

Common mistake: solving without the limit and only checking afterwards that the number of joints fits.

**A depth limit adds one dimension, and the split bounds still work inside each layer.**
