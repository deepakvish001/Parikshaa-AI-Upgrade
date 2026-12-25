## Problem

**Clean every reachable cell and bring the robot back to where and how it started.**

```text
Input       Output
2 3 2 1 0   5 YES
.#.
...
```

The free cells are the bottom row and the top cells of columns 1 and 3, five in all, each joined to the others. The robot ends where it began.

## Understand The Problem

- The robot gives no position, so you must count your own steps.
- A blocked move tells you that there is a rack or a wall.
- The answer needs the pose too, not only the cells.

> **Note:** Every call counts, so never visit a cell again for no reason.

## Coming Up With The Solution

### Example 1: a small corner of the room

Take free cells in an L shape: two in a column and one to the right of the lower one. Start at the bottom, facing up. Move up and clean. Every direction from there is blocked or visited, so turn round, step back and turn round again. Then turn right, move to the third cell, clean it and return in the same way.

**Why this example?** It shows that the return must restore the direction, or the next turn points the wrong way.

### Brute force

With the map you could count reachable cells by a search, but the robot shows nothing. Walking every path again, without remembering cells, uses far more calls than allowed.

### Optimal

Call the start (0, 0) facing up. Clean the cell and mark it. Try the four directions in turn order. If the next cell is new and the move succeeds, explore it, then turn twice, move, and turn twice. The robot is now exactly as before, so turn right for the next direction.

## Writing The Solution

Read the input, call `cleanRoom`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-office-sorting-ro-run]]

The time complexity is O(k), k is the number of reachable cells and the extra space is O(k).

Common mistake: coming back but forgetting to turn round again. Your coordinates then no longer match the robot.

**Undo every move exactly before you try the next one.**
