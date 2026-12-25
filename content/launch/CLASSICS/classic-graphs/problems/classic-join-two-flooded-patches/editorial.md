## Problem

**Find the fewest water cells to fill so that the two patches join.**

```text
Input   Output
3 3     3
L..
...
..L
```

The corners are 2 rows and 2 columns apart. A path of side steps between them has 4 steps, and so 3 water cells inside.

## Understand The Problem

- A patch is a group of `L` cells joined through sides.
- Filled cells must form a chain of side neighbours from one patch to the other.
- The answer is at least 1.

> **Note:** Corner contact does not join anything, so diagonal patches still need 1 cell.

## Coming Up With The Solution

### Example 1: a gap with a detour

Take rows `LL..`, `....`, `..L.`. From the left patch, the first ring of water holds the two cells below it and the cell to its right. The second ring has a cell in the middle row, third column, which sits right above the other patch. So 2 cells are enough.

**Why this example?** The best start is the second cell of the patch, not the first.

### Brute force

Label both patches and try every pair of cells, one from each. The gap is the row difference plus the column difference minus 1. Two patches of 45000 cells make about 2 billion pairs.

### Optimal

First collect one whole patch with a flood fill. Then treat all its cells as distance 0 and spread into the water ring by ring. All starting cells grow together, so the first contact with the other patch uses the fewest water cells. Every cell enters the queue once.

## Writing The Solution

Read the input, call `minFill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-join-two-flooded-patch-run]]

The time complexity is O(n·m) and the extra space is O(n·m).

Common mistake: starting the second search from one cell of the patch, or restarting it for each cell. Put them all in together.

**The distance between two groups is one search that starts from a whole group.**
