## Problem

**Find the side of the biggest square piece without a stain.**

```text
Input   Output
3 3     2
..x
...
x..
```

The four small squares at the top left are clean, so side 2 works. Side 3 would take the whole cloth, which has stains.

## Understand The Problem

- The piece follows the ruled lines, so its sides are whole numbers.
- It must be a square, not just a rectangle.
- The answer is the side, not the area.

> **Note:** Think of each square piece by its bottom-right corner.

## Coming Up With The Solution

### Example 1: an L of clean squares

Take `..` and `..`. The top row gives 1, 1. The left cell of the second row gives 1. The last cell has 1 above, 1 to the left and 1 diagonally, so it gives 1 + 1 = 2.

**Why this example?** It shows how three neighbours of side 1 make side 2.

### Brute force

Try each corner and each side and look at every small square inside. On a 500 by 500 cloth this is billions of checks.

### Optimal

A clean cell ends a square of side `k` only if the cells above, left and up-left end squares of side at least `k - 1`. So its side is `1 + min` of the three. Keep one row, and remember the old up-left value before it is overwritten.

## Writing The Solution

Read the input, call `biggestSquare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-biggest-stain-free-squa-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: looking only up and left, which misses a stain in the far corner.

**The weakest neighbour decides how big the square can be.**
