## Problem

**Repair a table of overlap shares that gives far-away boxes a share they do not have.**

```text
Input         Output
1             0.142857 0.000000 0.000000
2 3           0.000000 0.000000 0.500000
0 0 4 4
10 10 12 14
2 2 6 6
4 0 8 4
10 10 12 12
```

The first two boxes share a 2 by 2 square and cover 16 + 16 - 4 = 28, so the share is 0.142857. The far pairs give 0.

## Understand The Problem

- Row `i` belongs to the first camera, column `j` to the second.
- Touching at an edge gives a shared width of 0, so the share is 0.
- Boxes without area never cause a division by 0.

> **Note:** The symptom needs distance in both directions. Tests with overlapping boxes, or with boxes side by side, all pass, and so the fault lived on.

## Coming Up With The Solution

### Example 1: two small crates

Box one is 0 0 2 2 and box two is 5 6 8 7. The program finds a width of 2 - 5 = -3 and a height of 2 - 6 = -4. The product is 12, the guard sees nothing wrong, and the bottom is 4 + 3 - 12 = -5. The right width and height are both 0.

**Why this example?** Both numbers are negative here, so the product hides both signs.

### Brute force

Take each pair and first ask whether the boxes are apart in some direction; multiply only if not. This is slow for many boxes, but it never meets a negative side.

### Optimal

A negative width means "that far apart", so it must become 0 before it is used as a length. The same holds for the height. Guard both, then multiply. If only one of them is negative, the late guard happens to work, and that is why boxes side by side looked fine.

## Writing The Solution

Read the input, call `overlap_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n) and the extra space is O(m n).

Common mistake: Guarding only the width. Then boxes one above the other get a negative share.

**Guard the lengths, not the area; and test boxes that are apart in both directions.**
