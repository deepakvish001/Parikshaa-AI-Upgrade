## Problem

**Replace a kernel by the closest product of a column and a row, say how far off it is, and slide it over the image.**

```text
Input     Output
1         yes 0.000000
2 2 3 3   5.000000 10.000000
1 2       12.000000 5.000000
2 4
1 0 2
0 1 1
3 1 0
```

Every row is a multiple of `1 2`, so nothing is lost, the error is 0 and the first place gives 5.

## Understand The Problem

- A pure kernel has all its rows in one direction.
- The closest copy is slid, not the kernel you were given.
- The kernel is not flipped.

> **Note:** A soft round blur is pure, a plus sign and a slanted line are not. That is why phones blur quickly but sharpen slants slowly.

## Coming Up With The Solution

### Example 1: a plain diagonal kernel

Take the kernel `5 0` over `0 2`. It is the sum of two pure parts with the strengths 5 and 2. The stronger one is `5 0` over `0 0`. What is lost is a single 2, so the error is 2. On the image `1 1` over `1 1` the copy gives 5 and the kernel would give 7.

**Why this example?** It shows the copy and the error coming from the same split.

### Brute force

Build the full copy and multiply it with every patch. With a 101 by 81 kernel and 44,000 places that is about 360 million products.

### Optimal

The singular value decomposition writes the kernel as pure parts, strongest first. The first part is the closest pure copy, and the error is the root of the summed squares of all other strengths. Put the first strength into the column. Slide the column down the image, then slide the row along that result. Each pixel now costs `kh + kw` products and not `kh · kw`.

## Writing The Solution

Read the input, call `two_strokes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(kh kw min(kh, kw) + H W (kh + kw)) and the extra space is O(H W).

Common mistake: Finding the error as the total minus the first strength. For a pure kernel two large equal numbers are taken apart, and the root of the rounding rest is not 0.

**Rank one means two cheap passes; the other strengths tell what you lose.**
