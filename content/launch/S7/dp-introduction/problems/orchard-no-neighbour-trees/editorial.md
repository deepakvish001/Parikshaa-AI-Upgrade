## Problem

**Find the largest total from trees of which no two stand side by side.**

```text
Input       Output
5           17
8 3 2 9 4
```

The best totals after each tree are 8, 8, 10, 17 and 17, so Harpal takes 17 guavas.

## Understand The Problem

- `ripe[i]` is the count on one tree.
- Two picked trees must have at least one tree between them.
- They may have two or more trees between them.

> **Note:** The answer can reach about 5 · 10^13, so 32-bit integers are not enough.

## Coming Up With The Solution

### Example 1: four trees

Take 7, 2, 1, 8. After tree 1 the best is 7. Tree 2 keeps 7. Tree 3 gives max(7, 7 + 1) = 8. Tree 4 gives max(8, 7 + 8) = 15.

**Why this example?** The best set skips two trees in a row, which a simple every-second-tree rule misses.

### Brute force

Try to pick or skip every tree. That is about 2 to the power n choices, which is impossible for 100000 trees.

### Optimal

Look at the last tree. If it is skipped, the answer is the best of the trees before it. If it is picked, its neighbour is out, so add it to the best of the first i - 2 trees. Take the larger one. Only the last two answers are ever needed, so two variables are enough.

## Writing The Solution

Read the input, call `bestPick`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:orchard-no-neighbour-trees-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: comparing only the sum of the odd places with the sum of the even places.

**Take or skip, then keep the better of the two.**
