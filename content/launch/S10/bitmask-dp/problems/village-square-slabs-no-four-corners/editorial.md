## Problem

**Count the pavings with small stones and long slabs where every tree-free 2 by 2 block holds a whole slab.**

```text
Input   Output
2 2     6
..
..
```

A 2 by 2 square has 7 pavings. Only the one with four small stones lets four stones meet in the middle, so 6 are left.

## Understand The Problem

- A slab that only pokes into a block does not count: both its cells must be inside.
- A block with a tree has no rule.
- Different pairings are different ways.

> **Note:** The usual tiling state only says which cells are taken. Here you must also know which neighbour a cell is joined to.

## Coming Up With The Solution

### Example 1: one block, four places for a slab

In one free block a slab can sit on the left, the right, the top or the bottom. When you place the bottom right cell, the bottom slab is your own choice and the right slab is visible above you. The left slab is the previous cell, and the top slab was chosen one row earlier.

**Why this example?** It shows exactly which four facts the state has to keep.

### Brute force

Fill the grid in every possible way and check the blocks at the end. A 60 by 9 square has far more than 10^100 pavings.

### Optimal

Place cells row by row. For every column keep one of three values for its latest cell: open below, a slab going down, or joined to its left neighbour. Keep one more bit that says the previous cell was covered from above. At a new cell you may cover it from above, leave it single, start a slab downward, or join it to a single left neighbour. When it completes a free block, one of the four slabs must exist. There are at most 2 · 3^9 states per cell.

## Writing The Solution

Read the input, call `countPavings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:village-square-slabs-no-four-c-run]]

The time complexity is O(r · c · 3^c) and the extra space is O(3^c).

Common mistake: forgetting the left or the top slab, because the normal bit for each column has already been overwritten.

**In a profile DP, list what a later rule asks about, and store exactly that.**
