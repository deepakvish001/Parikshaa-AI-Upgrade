## Problem

**Count the grid houses at equal Manhattan distance from two booths, for many villages.**

```text
Input         Output
2             9
4 4 1 1 3 3   4
6 3 1 0 5 2
```

In the first village both differences are 2. The diagonal between the booths gives (2, 2), its ends are (1, 3) and (3, 1), and beyond each end a whole 2 by 2 corner block, the end included, is tied. That makes 1 + 4 + 4 = 9.

## Understand The Problem

- Distance is measured along lanes, not as a straight line.
- Only houses inside the village count.
- The answer can be close to 10^18.

> **Note:** Use 64-bit integers; in JavaScript the products need BigInt.

## Coming Up With The Solution

### Example 1: a slanted pair of booths

Take w = 8, h = 4 with booths (1, 1) and (5, 3), so dx = 4 and dy = 2. The sum 6 is even. The y difference lies between -2 and 2, so only columns 2, 3 and 4 can cancel it. Column 3 needs the rows where y is 2: one house. Column 4 needs y from 0 to 1: 2 houses. Column 2 needs y from 3 to 4: 2 houses. The count is 1 + 2 + 2 = 5.

**Why this example?** It shows the shape: one short diagonal with a straight tail at each end.

### Brute force

Check every house. A village can hold 10^18 houses, so only tiny villages work.

### Optimal

Write the condition as f(x) = -g(y), where f(x) = |x - ax| - |x - bx| and g is the same for y. Each is flat outside the booths and rises by 2 per step between them. Swap axes so dx ≥ dy and mirror until both booths rise. An odd dx + dy gives 0. If dy is 0, one full column is tied. Otherwise there are dy - 1 diagonal houses. If dx > dy, add two straight tails of ay + 1 and h - by + 1 houses; if dx = dy, add instead two corner rectangles with those heights and widths ax + 1 and w - bx + 1.

## Writing The Solution

Read the input, call `tiedHouses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:houses-equally-far-from-two-bo-run]]

The time complexity is O(1) per village and the extra space is O(1).

Common mistake: forgetting that equal differences make whole areas tied, not just a line.

**Fold the symmetric cases into one before you count.**
