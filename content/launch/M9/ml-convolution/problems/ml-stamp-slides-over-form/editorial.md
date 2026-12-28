## Problem

**Slide a kernel over an image, write the sum of products at every place, and say how much a half turn of the kernel changes each sum.**

```text
Input     Output
1         2 3
3 4 2 2   8 2 4
1 2 0 3   1 6 -1
4 1 2 0   4 2 -2
0 3 1 5   0 2 -4
1 0
2 -1
```

The first block 1 2 / 4 1 gives 8 with the kernel as it is and 4 with the turned one, so `out` starts with 8 and `gap` with 4.

## Understand The Problem

- The output is smaller than the image, because the kernel must stay inside.
- `out` uses the kernel exactly as it is given.
- `gap` is 0 everywhere when the kernel looks the same after a half turn.

> **Note:** A network learns its weights, so it would simply learn the turned ones. That is why libraries skip the turn and still say "convolution".

## Coming Up With The Solution

### Example 1: a mark one row high

Image row 4 0 1 3, kernel 2 1. The places give 8 + 0 = 8, 0 + 1 = 1 and 2 + 3 = 5. The turned kernel is 1 2: 4 + 0 = 4, 0 + 2 = 2, 1 + 6 = 7. The gaps are 4, -1 and -2.

**Why this example?** One row is enough to see the slide, the size 4 - 2 + 1 = 3, and the effect of the turn.

### Brute force

Four loops, two over the places and two over the kernel. At the real limits that is about a million products for each table, fine but slow in plain Python.

### Optimal

The block under the kernel is the slice from `r` to `r + kh` and from `c` to `c + kw`. It has the kernel's shape, so one array product and one sum give the output number. Put this in a helper and call it twice, the second time with the kernel reversed along both axes. Subtract the two tables.

## Writing The Solution

Read the input, call `slide_and_turn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H W kh kw) and the extra space is O(H W).

Common mistake: Turning only the rows. That is a mirror image, not a half turn; a kernel that is the same upside down would then show no gap.

**One place, one block, one sum of products; everything later in this chapter is built on it.**
