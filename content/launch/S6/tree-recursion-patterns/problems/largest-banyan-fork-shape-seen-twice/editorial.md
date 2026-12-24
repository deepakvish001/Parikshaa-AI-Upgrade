## Problem

**Find the largest branch shape that occurs at two different forks, with sides free to swap.**

```text
Input             Output
7                 2
1 2 3 4 -1 -1 5
```

Forks 2 and 3 each have one end below, on different sides. Swapping makes them equal, so the answer is 2.

## Understand The Problem

- A branch always goes all the way down.
- Swaps may happen at many forks at once.
- Two different branches of equal size cannot contain each other.

> **Note:** Equal size does not mean equal shape.

## Coming Up With The Solution

### Example 1: equal size, unequal shape

A branch of 3 forks can be a fork with two ends, or a line of three. Both have size 3, but no swap turns one into the other. A dictionary of shapes keeps them apart.

**Why this example?** Comparing only sizes would call these two alike.

### Brute force

Compare every pair of branches, trying both matchings of the sides. It is correct, but with 10000 forks there are about 50 million pairs.

### Optimal

A branch's shape is fixed by the two shapes under it, in no order. Give each new pair (smaller number, larger number) the next free number, with 0 for an empty side. Then two branches are alike exactly when they get the same number. Work bottom-up, keep the size too, and when a pair is found already in the dictionary, its size is a candidate. Each fork costs one lookup.

## Writing The Solution

Read the input, call `largestTwinBranch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:largest-banyan-fork-shape-seen-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the pair in left, right order, which misses swapped copies.

**Name shapes by the unordered names of their parts.**
