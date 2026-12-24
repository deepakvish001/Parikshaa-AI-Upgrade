## Problem

**Count the halls on the plan and the tiles in the biggest hall.**

```text
Input   Output
2 4     2 3
..#.
.##.
```

The left three floor tiles are joined by their sides. The wall column splits them from the two tiles on the right. So there are 2 halls and the biggest has 3 tiles.

## Understand The Problem

- Only side neighbours are joined, never corner neighbours.
- A single floor tile with walls all round is a hall of size 1.
- With no floor the answer is `0 0`.

> **Note:** The grid is a graph in disguise: each floor tile is a node with at most four edges.

## Coming Up With The Solution

### Example 1: a plan with a wall in the middle

Take the rows `..#` and `#..`. Start at the top left tile. It reaches the tile on its right. From there the way down leads to the middle tile of row 2, and then to the right one. All 4 floor tiles are one hall, so the answer is `1 4`.

**Why this example?** The hall bends, so scanning rows one by one is not enough. You must follow the neighbours.

### Brute force

Give each tile its own label and copy smaller labels to neighbours until nothing changes. A long winding hall needs very many rounds, and this is far too slow for 100000 tiles.

### Optimal

Scan the tiles in order. When you meet a floor tile that nobody has taken, a new hall begins. Put it on a stack, mark it, and take tiles off one by one. For each taken tile, push the free floor neighbours and mark them at once. When the stack is empty the hall is finished, so compare its size with the biggest. Every tile is pushed once, so the work grows with `n · m`.

## Writing The Solution

Read the input, call `hallSummary`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:museum-halls-and-the-biggest-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: marking a tile only when you take it off the stack. Then it can be pushed twice and counted twice.

**One search from each unvisited tile gives exactly one region.**
