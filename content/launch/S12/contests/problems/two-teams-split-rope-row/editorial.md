## Problem

**Count the blocks of ropes so that the block and the rest each connect all houses.**

```text
Input   Output
3 4     3
1 2
2 3
1 2
2 3
```

Ropes come as 1-2, 2-3, 1-2, 2-3. Each block of two neighbouring ropes has both kinds, and so does the rest, so three blocks work.

## Understand The Problem

- A block is a run of rope numbers from `L` to `R`.
- The second troop holds the ropes before `L` and after `R` together.
- The answer can be about 4.5 * 10^8.

> **Note:** With one house, every troop is happy, even with no rope.

## Coming Up With The Solution

### Example 1: a triangle used twice

Take three houses and ropes 1-2, 2-3, 3-1, 1-2, 2-3, 3-1. A block of 1 rope fails. A block of 2 different ropes connects all three houses and leaves 4 ropes that also do. There are 5 such blocks.

**Why this example?** It shows that the block and the rest need two ropes each, at least.

### Brute force

Check every block with a new union find for both troops. That is cubic in the number of ropes.

### Optimal

A longer block helps the first troop and hurts the second. So for each `L` the good `R` run from `A(L)` to `B(L)`. A larger `L` removes a rope from the block and gives it to the rest, so both `A` and `B` never go left. Find `A` with divide and conquer: solve the middle `L`, then the left half has a smaller range of `R` and so does the right half. Before each step keep joined exactly the ropes that every block of the subproblem contains. For `B`, keep the ropes that every rest contains. A union find by size without path compression can undo its joins.

## Writing The Solution

Read the input, call `countBlocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-teams-split-rope-row-run]]

The time complexity is O((n + m) log m log n) and the extra space is O(n + m).

Common mistake: checking the ropes before the block and after it separately. The second troop may need both together.

**Two monotone borders and a union find with undo count all blocks at once.**
