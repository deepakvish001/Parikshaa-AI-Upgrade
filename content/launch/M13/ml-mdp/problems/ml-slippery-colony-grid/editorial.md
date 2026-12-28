## Problem

**Write down, for every open cell and move, the chance of each cell it may end in and the average points it pays.**

```text
Input                   Output
1                       7
3 3 0.2000 -1 10 -5 3   -1.000000 0.000000 0.100000 0.000000 0.100000 0.800000
.#H                     7.000000 0.800000 0.000000 0.000000 0.100000 0.100000
...                     -1.500000 0.800000 0.000000 0.000000 0.100000 0.100000
D.#
1 1 0
1 2 0
2 1 0
```

From the middle cell, up is a wall. So the 0.8 of the move itself is a bump, and only the two slips of 0.1 change the cell.

## Understand The Problem

- Walls get no number, so a state number is not row times width plus column.
- A bump pays `step` too: it is a move, it only ends where it began.
- Home and drain pay when the robot arrives, never again after that.

> **Note:** Every line of `P` must add up to 1. That is a quick test for a missing bump.

## Coming Up With The Solution

### Example 1: a corner of the map

The robot stands in the top left corner, `slip` 0.2, and goes up. Up bumps with 0.8, the slip to the left bumps with 0.1, the slip to the right moves with 0.1. So it stays with 0.8 + 0.1 = 0.9.

**Why this example?** Two different ways end in the same cell, the case that is easy to lose.

### Brute force

Follow the three directions again for each question. That answers questions, but a learning program needs the whole tables.

### Optimal

Walk over the map once and number the open cells. For each road cell and each move go through three directions with their chances. If the next cell has a number, the robot ends there, otherwise it ends where it stands. Add the chance to `P` and the chance times the pay to `R`. For home and drain write a 1 on the cell itself.

## Writing The Solution

Read the input, call `build_world`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N * N) and the extra space is O(N * N).

Common mistake: Reading `rows[r - 1]` in row 0. Python gives the last row without any error, and the robot jumps across the map.

**Ask where each direction really ends, then add, never overwrite.**
