## Problem

**Count paths whose total weight is more than twice the largest weight.**

```text
Input       Output
5           3
3 2 2 5 1
1 2
2 3
3 4
4 5
```

Three paths starting at bead 1 pass. The path from 2 to 5 sits exactly on equality, so it does not count.

## Understand The Problem

- A path needs at least three beads to be balanced.
- The condition mixes a sum and a maximum.
- The count can pass 32 bits.

> **Note:** A maximum cannot be taken apart like a sum, so the two halves of a path must be handled in order of their maximum.

## Coming Up With The Solution

### Example 1: a star of light beads

Take a middle bead of weight 2 with three leaves of weight 2. Every pair of leaves makes a path of sum 6 and heaviest 2, so it is balanced. A path from the middle to a leaf has sum 4, which is exactly twice 2. The answer is 3.

**Why this example?** It shows both the strict rule and that only paths with three beads can pass.

### Brute force

Walk from every bead. That is about 2.4 billion paths for 70000 beads.

### Optimal

Choose a centroid and count the paths through it. For every bead of the piece keep the largest weight `m` and the sum `s` of its way to the centroid, centroid included. Joining two ways gives sum `s1 + s2 - w_c` and maximum equal to the larger `m`. Sort by `m`, so when a way is processed, its `m` is the maximum with every earlier one. Then it needs an earlier sum of at least `2m + w_c - s + 1`, which a Fenwick tree counts. Pairs from the same branch are not real paths, so run the same count on each branch alone and subtract it. Remove the centroid and repeat. Pieces halve, giving `O(n log^2 n)`.

## Writing The Solution

Read the input, call `balancedPaths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:necklace-without-overpowering-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: forgetting the subtraction, or adding the centroid weight twice.

**When a condition has a maximum, sort by it and it turns into a constant.**
