## Problem

**For every cell, say which number every filling has there, or `-1` if fillings differ.**

```text
Input   Output
2 2     -1 -1
1 1     -1 -1
1 1
1 1
1 1
```

The two ones of a filling must be in different shelves and kinds, so there are two diagonal fillings and every cell changes between them.

## Understand The Problem

- A filling is a flow: source to shelf with `rowNeed`, shelf to kind with `cap`, kind to sink with `colNeed`.
- A filling exists only if both sums are equal and the max flow reaches that sum.
- The question is about all fillings, not the one your program happened to find.

> **Note:** You do not need to list fillings. One filling and its residual graph describe all the others.

## Coming Up With The Solution

### Example 1: a half used cell that cannot move

Shelves need 5 and 3, kinds need 2 and 6, and shelf 2 cannot hold kind 1. So shelf 2 has 3 of kind 2, shelf 1 has 2 of kind 1 and 3 of kind 2. The first cell is 2 out of a limit of 9, yet it can never change.

**Why this example?** A cell between 0 and its limit looks free, but it moves only if a whole loop of other cells can move with it.

### Brute force

Listing all fillings is exponential. Running a new max flow for every cell is correct, but 3200 flows are too slow.

### Optimal

Take one filling `x`. In the residual graph, shelf to kind exists when `x < cap`, and kind to shelf when `x > 0`. A second filling differs by a set of cycles. So a cell can go up if there is a path from its kind back to its shelf, and down if there is a path from its shelf to its kind. In both searches, do not use the direct arc of the same cell, because going there and back changes nothing.

## Writing The Solution

Read the input, call `fixedCells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:costume-count-sheet-forced-cel-run]]

The time complexity is O(max flow + r² · c²) and the extra space is O((r + c)²).

Common mistake: taking strongly connected components. The two arcs of one half used cell already form a component, and you call it free.

**One solution plus its residual cycles gives every other solution.**
