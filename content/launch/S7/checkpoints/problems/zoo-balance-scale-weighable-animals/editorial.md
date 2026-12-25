## Problem

**Count the positive weights that some placement of blocks on both pans can balance.**

```text
Input      Output
4          40
1 3 9 27
```

With blocks 1, 3, 9 and 27 every weight from 1 to 40 can be made, so the count is 40.

## Understand The Problem

- A block on the right pan helps to hold the animal up.
- A block on the left pan adds to the animal's side.
- The weight x equals right blocks minus left blocks.

> **Note:** The same weight may be possible in many ways, but it is counted once.

## Coming Up With The Solution

### Example 1: two blocks of different size

Take blocks of 2 and 7 grams. Alone they weigh 2 and 7. Both on the right weigh 9. One on each side weighs 7 minus 2, which is 5. So the weights are 2, 5, 7 and 9, four of them.

**Why this example?** The difference 5 only appears because a block can sit next to the animal.

### Brute force

Try each of the three places for every block. There are 3 to the power n placements, which is far too many for 200 blocks.

### Optimal

Think of each block as adding +w, -w or nothing to a difference. So build the set of reachable differences block by block, starting with only 0. The set is symmetric, so keeping absolute values is enough: from d the block gives d + w and the distance between d and w. The total weight is at most 50000, so the table is small. Finally count the reachable differences above zero.

## Writing The Solution

Read the input, call `countWeighable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:zoo-balance-scale-weighable-an-run]]

The time complexity is O(n · S) and the extra space is O(S).

Common mistake: putting blocks on one pan only, which finds sums but never differences.

**Three choices per item become reachable differences.**
