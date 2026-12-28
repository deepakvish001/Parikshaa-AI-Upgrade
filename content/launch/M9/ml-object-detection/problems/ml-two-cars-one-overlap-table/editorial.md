## Problem

**Fill two tables with the overlap scores of every box of one set against every box of the other.**

```text
Input      Output
1          0.1428571 0.0000000
1 2        -0.0793651 -0.4000000
0 0 4 4
2 2 6 6
8 0 10 4
```

The first pair shares 4 out of a union of 16 + 16 - 4 = 28. The second pair shares nothing, yet its GIoU is -0.4, because 16 of the 40 units around both boxes are empty.

## Understand The Problem

- Rows belong to `a` and columns to `b`; the table is usually not a square.
- Boxes that only touch share an area of 0.
- GIoU goes from just above -1, or -1 itself for boxes of area 0, up to 1.

> **Note:** The difference matters while training. If the predicted box misses the car, IoU stays 0 however it moves, so it cannot say which way is better.

## Coming Up With The Solution

### Example 1: two scooters side by side

Boxes 0, 0, 2, 2 and 3, 0, 5, 2. In x the larger start is 3 and the smaller end is 2, so the length is -1, which counts as 0. The union is 8, the outer box 5 by 2 = 10. IoU is 0 and GIoU is 0 - 2 / 10 = -0.2.

**Why this example?** The negative length appears here, and it must not survive.

### Brute force

Two loops go through all pairs. The formulas are the same, but 30,000 pairs in plain Python are slow when a detector needs them for every photo.

### Optimal

Add an axis to each set, so that shapes `(n, 1, 4)` and `(1, m, 4)` meet in every pair. The larger starts and smaller ends give the shared sides; clamp them at 0, then multiply. The smaller starts and larger ends give the outer box. Divide only where the lower number is positive.

## Writing The Solution

Read the input, call `overlap_tables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * m) and the extra space is O(n * m).

Common mistake: Clamping the product at 0 instead of the two sides. Two negative sides multiply to a positive area.

**Clamp each side at 0 first, multiply after.**
