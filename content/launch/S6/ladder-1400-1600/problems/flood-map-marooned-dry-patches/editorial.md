## Problem

**Count the dry patches that never touch the edge of the map, and give the size of the biggest one.**

```text
Input   Output
4 5     1 3
#####
#..#.
#.##.
#####
```

The patch of three cells sits inside the water, so it needs a boat. The two cells in the last column are reachable from outside.

## Understand The Problem

- Dry cells are joined only by a shared side, not by a corner.
- One cell on the edge is enough to save the whole patch.
- If nothing is marooned the answer is `0 0`.

> **Note:** The property belongs to the patch, not to a single cell. So finish the whole patch before deciding.

## Coming Up With The Solution

### Example 1: a room inside walls of water

Take a 3 by 4 map with rows `####`, `#..#`, `####`. Start at the cell in row 1, column 1. Its neighbour on the right is dry and is added. Neither cell is in the first or last row or column, so this is one marooned patch of size 2.

**Why this example?** It is the smallest map where a patch has more than one cell and still has no way out.

### Brute force

Start a new spread from every dry cell and walk its whole patch each time. It is correct, but one patch of 90000 cells is then walked 90000 times, which is billions of steps.

### Optimal

Keep a visited mark. From each unvisited dry cell, spread to dry neighbours with a stack or a queue. While doing so, count the cells and set a flag if a cell is on the edge. After the patch ends, if the flag is not set, add one to the count and update the biggest size. Every cell is handled once. A stack is safer than recursion here, because a patch can have 90000 cells.

## Writing The Solution

Read the input, call `maroonedPatches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flood-map-marooned-dry-patches-run]]

The time complexity is O(r·c) and the extra space is O(r·c).

Common mistake: stopping the spread as soon as an edge cell is found. The rest of the patch stays unvisited and is later counted as a new marooned patch.

**Finish the component first, then judge it.**
