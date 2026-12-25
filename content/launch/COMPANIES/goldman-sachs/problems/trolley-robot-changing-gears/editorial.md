## Problem

**Find the fewest moves for the robot to end a move on the dock.**

```text
Input     Output
1 7 2     4
2 1
S.....T
```

With gears 2 and 1 the robot can reach columns 3, then 4, then 6, then end on column 7 in move 4. No shorter series of moves ends on column 7.

## Understand The Problem

- The gear of a move depends only on its number, not on where the robot is.
- A shelf anywhere on the way blocks the whole roll.
- Passing over the dock does not count.

> **Note:** The same cell may have to be visited twice, with different gears coming next.

## Coming Up With The Solution

### Example 1: a short aisle

Take the aisle `ST..` with gears 1 and 2. Move 1 rolls 1 cell onto the dock, so the answer is 1. With gears 2 and 1, move 1 rolls over the dock to column 3, and move 2 rolls 1 cell back onto it, so the answer is 2.

**Why this example?** It shows that rolling over the dock and ending on it are different things.

### Brute force

Keep the set of cells possible after exactly t moves and build the next set, for every t. It visits up to R·C cells for each of R·C·K move numbers, far too slow at 200 by 200.

### Optimal

What the robot can do next depends only on its cell and on `moves mod K`. So there are at most R·C·K states. A breadth first search over them, one move at a time, reaches each state first with the fewest moves. From a state try four directions and walk the roll cell by cell. Stop at the first roll that ends on the dock.

## Writing The Solution

Read the input, call `fewestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trolley-robot-changing-gears-run]]

The time complexity is O(R · C · K · 4 · 3) and the extra space is O(R · C · K).

Common mistake: keeping one visited mark per cell. A later arrival with another gear is then lost.

**When the rule changes with time, put the time modulo its period into the state.**
