## Problem

**Find the slope and the height that make the sum of the squared misses smallest.**

```text
Input   Output
2       2.500000 0.500000
3       0.000000 5.500000
0 1 2
1 2 6
2
5 5
3 8
```

Measured from the averages 1 and 3, the points are (-1, -2), (0, -1) and (1, 3). The products add up to 5 and the squares of x to 2, so the slope is 2.5 and the line meets x = 0 at 0.5.

## Understand The Problem

- A miss is measured straight up or down, not at a right angle to the line.
- The two equations say that the misses add up to 0, and that x times the miss adds up to 0. They are called the **normal equations**.
- When all x are equal both equations say the same, so a rule must choose the line.

> **Note:** The second fact means that the list of misses stands at a right angle to the list of x. The same is true for every least squares fit.

## Coming Up With The Solution

### Example 1: three kurtas

Points (2, 1), (4, 4), (6, 4). Averages 4 and 3. From there: (-2, -2), (0, 1), (2, 1). Products 4 + 0 + 2 = 6, squares 4 + 0 + 4 = 8, slope 0.75, height 3 - 0.75 · 4 = 0. The misses are -0.5, 1 and -0.5: they add up to 0.

**Why this example?** The misses can be checked by hand against both facts.

### Brute force

Solve the two equations with exact fractions. It is right, but fractions of long numbers are slow.

### Optimal

Ask first for the height: the misses must add up to 0, so the line passes through both averages. Move the origin there and only the slope is left: the sum of products over the sum of squares of x. The moved numbers are small, so nothing large cancels.

## Writing The Solution

Read the input, call `cloth_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using raw sums like the sum of x squared. For x near a million the useful part sits behind 12 digits that cancel.

**Move to the averages first, then divide two short sums.**
