## Problem

**Count the ways to tile a 2 × n corridor with bars and L tiles.**

```text
Input   Output
5       24
```

For 5 columns the counts grow as 1, 2, 5, 11, 24, and the last one is printed.

## Understand The Problem

- Both shapes may be turned in every direction, so there are two ways to place a bar and four ways to place an L.
- The order in which tiles are laid does not matter, only the final picture.
- The answer is the count modulo `998244353`.

> **Note:** A tile can leave one cell of the next column covered. That half filled edge is what a simple two-term rule misses.

## Coming Up With The Solution

### Example 1: three columns

For 3 columns there are 5 ways: three upright bars; one upright bar and two flat ones in either order; and two pictures made of two L tiles that lock into each other.

**Why this example?** The two L pictures are exactly the ones that only bars would never give.

### Brute force

Fill the first empty cell with every possible tile and recurse. The number of pictures grows more than twice per column, so it dies near 30 columns.

### Optimal

Fill from the left. Let `full[i]` be the ways to fill exactly `i` columns, and `half[i]` the ways where column `i` has only its top cell filled and all earlier cells are full. A half edge comes from a longer half edge closed with a flat bar, or from an L on a full edge: `half[i] = half[i-1] + full[i-2]`. A full edge comes from an upright bar, two flat bars, or an L filling the gap of either row: `full[i] = full[i-1] + full[i-2] + 2 * half[i-1]`.

## Writing The Solution

Read the input, call `countLayouts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-floor-tiling-wa-run]]

The time complexity is O(n) and the extra space is O(n), O(1) with a few variables.

Common mistake: forgetting the factor 2. The gap can be on the top row or on the bottom row.

**In tiling counts, the state is the shape of the unfinished edge.**
