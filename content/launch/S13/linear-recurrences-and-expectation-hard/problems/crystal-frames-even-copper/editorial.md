## Problem

**Count spanning trees with an even number of copper edges in a graph whose edges are short.**

```text
Input   Output
4 4 2   2
1 2 0
2 3 1
1 3 0
3 4 1
```

There are 3 frames, and 2 of them have two copper rods.

## Understand The Problem

- A frame always has exactly `n - 1` rods.
- Rods for the same pair are different rods.
- With one atom the empty frame counts.

> **Note:** The determinant leaves out one atom. Leaving out the last one keeps the band.

## Coming Up With The Solution

### Example 1: three atoms, rod 1-2 copper, rods 1-3 and 2-3 silver

With signs, atom 1 has the diagonal number -1 + 1 = 0. The matrix for the atoms 1 and 2 is [0, 1], [1, 0]. Exchange the rows: the product is 1, and the sign gives -1. All frames: 3. So (3 - 1) / 2 = 1 even frame, the one with the two silver rods.

**Why this example?** The first pivot is 0 although the determinant is not. This happens only because of the negative weights.

### Brute force

Trying all choices of n - 1 rods is hopeless beyond some 15 rods. A full matrix would need n³ steps, about 8 · 10^12.

### Optimal

The determinant of the weighted matrix adds the product of the weights over all trees. With copper weight 1 it is even + odd, with copper weight -1 it is even - odd. Half of the sum is the answer. Rods are short, so row r is empty outside r - d to r + d. In each column only d + 1 rows can hold a number. Take one that is not 0 as the pivot, exchange, turn the sign, and clear the others. An exchanged row reaches up to 2d places to the right, so keep that many.

## Writing The Solution

Read the input, call `evenCopperFrames`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crystal-frames-even-copper-run]]

The time complexity is O(m + n · d²) and the extra space is O(n · d).

Common mistake: returning 0 when the diagonal number is 0, as one may do for plain counts of connected graphs.

**A weight of -1 separates even from odd, and a band makes the determinant cheap.**
