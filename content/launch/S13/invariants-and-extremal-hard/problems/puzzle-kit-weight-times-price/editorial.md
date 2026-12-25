## Problem

**Pick exactly `k` puzzles so that total weight times total cost, with the box, is smallest.**

```text
Input         Output
5 2 1 2       119
5 4 12 10 1
7 12 5 10 8
```

Puzzles 1 and 5 give 7 grams and 17 rupees, so 119. The lightest kit costs 132 and the cheapest kit 252.

## Understand The Problem

- Every kit is one point: full weight across, full cost up.
- Both numbers are never negative, so lower and more to the left is better.
- The box only moves all points by the same step.

> **Note:** There are far too many kits to list, but few of them are corners.

## Coming Up With The Solution

### Example 1: three single puzzles

Take `k = 1`, no box, and puzzles (1, 10), (10, 1), (3, 3). The two ends have bill 10. The line through them has weight + cost = 11, and (3, 3) lies below with 6. Its bill is 9, the best.

**Why this example?** The winner is neither the lightest nor the cheapest, and a line shows it.

### Brute force

Try every group of `k` puzzles. For 1000 puzzles this number has hundreds of digits.

### Optimal

On a falling segment the product is a hill, so its smallest value is at an end. So some corner of the hull wins. For two known corners take the direction `x, y` of their line, and pick the `k` smallest values of `x*a + y*b`. If this kit is strictly below the line, it is a new corner, and both halves are searched again. Otherwise nothing lies below.

## Writing The Solution

Read the input, call `smallestProduct`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:puzzle-kit-weight-times-price-run]]

The time complexity is O(h · n log n), h is the number of corners and the extra space is O(n).

Common mistake: taking the smallest `a*b` first. The bill multiplies sums, not single puzzles.

**A concave goal is won at a corner, and a corner is only a sort away.**
