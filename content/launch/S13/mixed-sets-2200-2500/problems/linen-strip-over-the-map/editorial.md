## Problem

**Find the narrowest strip, in any direction, that covers chests with at least `W` coins, and give the square of its width.**

```text
Input   Output
4 11    2 5
6 1 4
3 2 3
5 6 3
5 2 5
```

The strip between the line through (3, 2) and (6, 1) and the chest (5, 2) covers 12 coins. No narrower strip holds 11, so the square is 2/5.

## Understand The Problem

- A chest on the edge of the strip counts.
- The covered chests can hold more than `W` coins.
- The answer is a square, so whole numbers are enough: a cross product squared over a length squared.

> **Note:** Print the fraction in lowest terms, and `0 1` when one line is enough.

## Coming Up With The Solution

### Example 1: a triangle that must be covered

Take chests at (0, 0), (2, 0) and (0, 2) with one coin each and W = 3. Along the side from (0, 0) to (2, 0) the third chest is 2 away, so the square is 4. Along the long side the third chest has cross product 4 and the length squared is 8, so the square is 16/8 = 2. The answer is `2 1`.

**Why this example?** It shows that the direction of the pair decides the width.

### Brute force

Sort all chests for every pair direction. That is 319600 sorts of 800 chests, far too slow.

### Optimal

Turn a strip around a fixed set of chests. While each edge touches one chest, the width is a part of a sine curve and gets smaller towards one end. So a best strip has two chests on one edge. Sort all pair directions. Keep the chests in their order across the strip. When the direction of a pair comes, its two chests are neighbours and swap, so one prefix sum changes. Start one strip at the pair's line going up and one going down. A binary search on the prefix sums finds the other edge.

## Writing The Solution

Read the input, call `narrowestStrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:linen-strip-over-the-map-run]]

The time complexity is O(n^2 log n) and the extra space is O(n^2).

Common mistake: trying only one of the two sides, or comparing the widths as decimals.

**Between two pair directions the order does not change, so only n(n-1)/2 moments matter.**
