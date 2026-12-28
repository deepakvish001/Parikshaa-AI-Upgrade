## Problem

**Find the two faults in the pushes of the moving operations and repair them, so that every slope lands in its home cell.**

```text
Input                     Output
2                         2 4 2
3                         1 2 3 4 5 6 7 8
leaf 1 2                  2 1 2
leaf 3 2                  10 20
glue 0 0 1                2 3 2
10 20 30 40 50 60 70 80   30 40 50 60 70 80
2                         3 2 2 1
leaf 2 1 2                1 3 2 4
turn 0 2 0 1              3 2 1 2
5 6 7 8                   5 7 6 8
```

Case 1 glues 1 row to 3 rows; cutting the seed into two equal parts gives 2 rows for a page of 1. Case 2 turns three axes, and the same turn again does not bring them back.

## Understand The Problem

- The values were always right, so only the pushes can be at fault.
- `reshape` is fine: reading row by row has the same order in both directions.
- The same sheet glued twice collects two shares, because the push adds.

> **Note:** Both faults were invisible for the old tests. A swap of two axes is its own way back, and equal sheets are cut rightly by equal parts.

## Coming Up With The Solution

### Example 1: a turn by hand

Let the page have shape `(5, 6, 7)` and `axes = (2, 0, 1)`. The result has shape `(7, 5, 6)`. Turning with `(2, 0, 1)` again gives `(6, 7, 5)`, which is wrong. Where does each old axis stand now? Axis 0 is at place 1, axis 1 at place 2, axis 2 at place 0. Turning with `(1, 2, 0)` gives `(5, 6, 7)`.

**Why this example?** Three different sizes show the mistake in the shape at once; a cube would show it only in the numbers.

### Brute force

Give every cell a number and let it travel through the tape. The last page then says for each slope where its home is. It is simple and surely right, but it walks over each cell of each sheet in Python.

### Optimal

For the turn, make the axes positive and take `np.argsort` of them: it lists, for every old axis, its place in the new order. For the glue, take each sheet's own size along the axis and add them up; all sums but the last are the places to cut. `np.split` accepts such a list.

## Writing The Solution

Read the input, call `turn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * N) and the extra space is O(m * N).

Common mistake: Using `np.argsort` on `(-1, 0, 1)` directly. It puts -1 first, as if the last axis were the first.

**Test moving operations with three different sizes, never with a square.**
