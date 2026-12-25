## Problem

**Find the fewest moves to the door when the rider may only go straight or turn right.**

```text
Input   Output
2 3     2
S.D
...
```

The door is two cells to the right of the shop with open road between, so two straight moves do it.

## Understand The Problem

- The direction of the last move matters as much as the cell.
- The first move is free to choose.
- The same cell may be crossed twice, with different headings.

> **Note:** Three right turns do the job of one left turn, but only if there is room around the corner.

## Coming Up With The Solution

### Example 1: a left turn that must be replaced

Picture a rider who moved right and now wants to go up. That is a left turn. In open ground he can instead go right once more, turn right to go down, turn right to go left, and turn right to go up. This costs more moves and needs free cells.

**Why this example?** It shows why a cell can be needed with more than one heading, so a single visited mark per cell is wrong.

### Brute force

Keep the best move count for every cell and heading and update all of them until nothing changes. On a long winding road one pass carries the news only a little further, so it takes thousands of passes.

### Optimal

Make each state a pair of cell and heading. There are at most 4 times r times c states. Put the four first moves in a queue. From a state, the only moves are straight and right, which is heading `d` and `(d + 1) % 4`. Breadth-first search gives states in order of moves, so the first state on `D` is the answer. If the queue empties, return -1.

## Writing The Solution

Read the input, call `fewestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rider-route-without-left-turns-run]]

The time complexity is O(r·c) and the extra space is O(r·c).

Common mistake: marking only the cell as visited. A later arrival from another direction is then lost.

**When the next step depends on how you arrived, put that in the state.**
