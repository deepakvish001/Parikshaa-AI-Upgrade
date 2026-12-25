## Problem

**Cover all stained tiles with non-overlapping square mats at the lowest price, or report -1.**

```text
Input    Output
2        10
5 12 0
.x
x.
```

There are two stains on a diagonal. Two mats of side 1 cost 10. A mat of side 2 covers both but costs 12, so 10 wins.

## Understand The Problem

- A mat may hide clean tiles, never a pillar.
- Mats do not overlap, and each size has its own price.
- Price 0 means the size cannot be bought.

> **Note:** Cheapest per mat is not cheapest in total, and the biggest mat first is not safe. All real choices must be tried.

## Coming Up With The Solution

### Example 1: a two by two block of stains

Take a 2 by 2 floor, all stained, prices 3, 10 and 20. Four small mats cost 12. One side 2 mat costs 10. The answer is 10.

**Why this example?** Here the larger mat wins although a small one is much cheaper, so both choices must be compared.

### Brute force

Take the first uncovered stain, try every mat that can cover it, and recurse. It is right, but on an 8 by 8 floor of stains the number of layouts is far beyond billions.

### Optimal

Scan tiles row by row. A tile already under a mat is skipped. Otherwise either leave it bare, if it is not stained, or start a mat with its top-left corner there. The future depends only on the tile and on how many more rows each column is covered. Two layouts with the same profile have the same best continuation, so store it.

## Writing The Solution

Read the input, call `cheapestMats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:priced-square-mats-on-dirty-fl-run]]

The time complexity is O(N^2 · 4^N) states at most, far fewer in practice and the extra space is O(N^2 · 4^N).

Common mistake: placing a mat only when its top-left tile is stained. A mat may need to start on a clean tile to the left of or above the stain.

**In a grid search, remember the boundary of what is filled, not how you filled it.**
