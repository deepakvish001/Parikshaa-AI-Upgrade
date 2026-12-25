## Problem

**Cover all free cells with free mats of two cells and paid patches of one cell, as cheaply as possible.**

```text
Input   Output
2 2     2
5 2
4 -1
```

The mat on the prices 5 and 4 leaves only the price 2 to patch.

## Understand The Problem

- `cost[i][j]` is what a single patch on that cell costs; `-1` is a pillar.
- A mat is free, but it needs two free neighbouring cells.
- The answer is only the sum of the patches.

> **Note:** The height is at most 10, while the width can be 100. A small height is the sign for a profile state.

## Coming Up With The Solution

### Example 1: a mat choice that matters

Take one row with prices 5, 100, 100, 5. A greedy crew puts its first mat on the two cells of price 100 and then patches both ends, paying 10. Two mats, one on each side, pay 0.

**Why this example?** The pair with the most money is not always part of the cheapest cover.

### Brute force

Always take the first uncovered cell and try all three moves. The number of covers grows exponentially, so it cannot finish for a 10 by 100 floor.

### Optimal

Go column by column and, inside a column, top to bottom. When you reach a cell, every earlier cell is finished. A mat placed earlier can cover only some of the next `h` cells, so those `h` yes or no values are the whole state. If the current cell is already covered or is a pillar, move on. Otherwise patch it, or place a mat to the right, or place a mat downwards, when the neighbour is free. Keep the smallest cost for each mask. The work is about one hundred thousand masks times a few moves.

## Writing The Solution

Read the input, call `cheapestCover`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stage-floor-mats-cheapest-patc-run]]

The time complexity is O(w · h · 2^h) and the extra space is O(2^h).

Common mistake: Forgetting that the cell below may already be covered, or that the cell to the right is a pillar.

**When one side of a grid is tiny, remember only the boundary between done and not done.**
