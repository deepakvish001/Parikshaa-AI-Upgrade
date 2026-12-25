## Problem

**For each room find the mat area that the table does not hide.**

```text
Input     Output
1         24
0 0 4 4
2 2 6 6
3 3 5 5
```

The two mats make 28 together, and 4 of it is under the table.

## Understand The Problem

- Coordinates are corners, so width is `x2 - x1`, with no plus one.
- Rectangles that only touch share no area.
- The table may lie partly or wholly away from the mats.

> **Note:** Two negative sides multiply to a positive number, so clamp each side first.

## Coming Up With The Solution

### Example 1: two strips and a square table

A = (0, 0, 6, 2), B = (0, 1, 6, 3), T = (2, 0, 4, 3). A and B have 12 each and share 6, so 18. The table takes 4 from A, 4 from B and 2 from both, so 6. Visible: 12.

**Why this example?** Here every one of the six terms is more than zero.

### Brute force

Cut the floor at every edge coordinate into small blocks and test each block. It works, but it is long to write.

### Optimal

The common part of rectangles starts at the largest left side and ends at the smallest right side; the same holds for y. For the mats alone, `A + B` counts `AB` twice, so the union is `A + B - AB`. The part of this union under the table is the union of `AT` and `BT`: `AT + BT - ABT`. Subtract the second from the first. Each area can reach 4·10^18 and A + B is 8·10^18, which fits in signed 64 bits.

## Writing The Solution

Read the input, call `visibleArea`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-mats-on-floor-under-tabl-run]]

The time complexity is O(t) and the extra space is O(t).

Common mistake: subtracting the table's whole area, or forgetting to add back ABT.

**Overlap with max and min, then add and subtract so that each patch counts once.**
