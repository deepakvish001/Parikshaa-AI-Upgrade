## Problem

**Count the pieces of land that the bunds cut a square farm into.**

```text
Input   Output
2       5
/\
\/
```

Each of the four bunds runs from the middle of one side of the farm to the middle of the next side. Together they close a diamond. The diamond is one piece and the four corners outside it are four more, so 5.

## Understand The Problem

- A bund is a wall along one diagonal of a plot.
- Water moves freely inside a plot on each side of its bund, and across the side shared by two plots.
- A farm with no bund is one piece.

> **Note:** One plot can hold parts of two different pieces, so the unit we count with has to be smaller than a plot.

## Coming Up With The Solution

### Example 1: a short wall across two plots

Take 2 by 2 plots with `\` in the top-left and `\` in the bottom-right, the other two empty. The two bunds make one wall from the top-left corner of the farm to the bottom-right corner. The farm falls into an upper part and a lower part: 2 pieces.

**Why this example?** The two bunds meet only at the centre point. It shows that water must not slip through such a point.

### Brute force

Draw each plot as 3 by 3 little squares and colour the bund's diagonal. Flood fill the free squares and count the fills. It is correct and linear, but it uses 9 squares a plot. A 2 by 2 picture looks enough and is not.

### Optimal

Cut each plot by both diagonals into four triangles. A `/` keeps top with left and right with bottom. A `\` keeps top with right and bottom with left. An empty plot joins all four. The right triangle always meets the left triangle of the next plot, and the bottom one meets the top one below. Union all these and count the groups.

## Writing The Solution

Read the input, call `countPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fields-cut-by-slanting-run]]

The time complexity is O(n²), times a near-constant from union find and the extra space is O(n²).

Common mistake: treating each plot as a single node, or drawing it 2 by 2, which closes gaps that water can pass.

**When a line cuts a cell, cut the cell too, and then ordinary union find counts the regions.**
