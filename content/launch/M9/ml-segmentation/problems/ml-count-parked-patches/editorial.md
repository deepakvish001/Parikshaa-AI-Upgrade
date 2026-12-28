## Problem

**Repair a program that numbers the connected patches of a mask, drops small ones and sorts the rest by size.**

```text
Input     Output
2         2 2 2
3 5 8 2   0 0 1 0 2
00101     0 1 0 0 2
01001     0 0 0 0 0
00000     3 2 1 1
2 4 4 1   0 2 0 0
0100      3 0 1 1
1011
```

With corners counting, the pixel in row 0, column 2 and the one in row 1, column 1 are one patch of 2. It is as large as the pair on the right, and it starts first.

## Understand The Problem

- Four of the 8 neighbours come earlier in reading order: left, above left, above, above right.
- A patch with exactly `least` pixels stays.
- The final numbers have nothing to do with the numbers of the first pass.

> **Note:** The smallest number of a patch belongs to its first pixel in reading order, so it also settles the order of equal sizes.

## Coming Up With The Solution

### Example 1: three queues that meet

Numbers 1, 2 and 3 start in the top row. Below, 1 meets 2: the note of 2 says 1. Later another arm of 2 meets 3. The broken program takes the smaller, 2, and writes 2 into the notes of both 2 and 3. The link from 2 to 1 is gone. With roots, 2 leads to 1, so the note of 3 becomes 1.

**Why this example?** It needs three numbers. With two, the mistake never shows, which is why simple pictures looked right.

### Brute force

Let each pixel take the smallest number around it until nothing changes. In a snake of 74,000 pixels the number crawls along the whole body, so very many passes are needed.

### Optimal

Read the mask once. A pixel asks its earlier neighbours for their roots. With none it opens a new number; otherwise it takes the smallest root, and the other roots are hung under it. Then replace every number by its root, count the sizes, drop the small ones and sort by falling size and rising root.

## Writing The Solution

Read the input, call `number_patches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H * W), up to a tiny factor, and the extra space is O(H * W).

Common mistake: Repairing only one of the two faults. The missing neighbour above on the right shows only with `near = 8`, the lost note with both.

**Join roots, never the numbers you happen to hold.**
