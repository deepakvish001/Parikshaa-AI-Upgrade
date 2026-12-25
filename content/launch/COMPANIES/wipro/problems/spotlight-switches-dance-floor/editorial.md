## Problem

**Follow a bouncing spotlight that switches lamps, then count the lamps that are on.**

```text
Input    Output
3 4 5    3 2 2
1 1 SE
0000
0000
0000
```

The five moves visit four different tiles. One of them is visited twice, so only three lamps stay on.

## Understand The Problem

- `way` gives the vertical and the horizontal step.
- A wall turns only the step that would leave the floor.
- A move is never lost while turning.

> **Note:** A tile visited an even number of times ends as it began.

## Coming Up With The Solution

### Example 1: one wall at a time

Take 3 rows and 5 columns, start `(3,2)` going `SE`. Row 4 does not exist, so `S` becomes `N`, and the light goes to `(2,3)`. Then `(1,4)`. Now row 0 does not exist, so it turns down and goes to `(2,5)`.

**Why this example?** Only the row turns each time; the column keeps going right.

### Brute force

The row position repeats every 2(r-1) moves, and the column every 2(c-1). So each position can be computed from the move number, and visits counted afterwards.

### Optimal

Keep the position and two steps of `+1` or `-1`. For each of the `t` moves, check the next row and the next column separately and turn that step if needed. Move, and switch the lamp with `1 - value`. At the end add up the grid. That is at most about 700000 simple operations.

## Writing The Solution

Read the input, call `spotWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spotlight-switches-dance-floor-run]]

The time complexity is O(t + r · c) and the extra space is O(r · c).

Common mistake: reversing both steps when only one wall is reached.

**Two independent directions make two independent checks.**
