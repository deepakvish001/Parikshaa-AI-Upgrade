## Problem

**Lay all patches out as columns, compute the layer with one product, and count how often each pixel is used.**

```text
Input                 Output
1                     4 2
1 1 2 3 1 2 2 1 0 1   2 3 5 9
1 2 3 4 5 9           6.00 3.00
1 0 0 -1              1 2 1
10                    1 2 1
1
```

The two patches are `1 2 4 5` and `2 3 5 9`; the middle column of the photo is in both, so its count is 2.

## Understand The Problem

- The order inside a column must match the order of the flattened kernel.
- Border zeros are inside `cols` but not inside `counts`.
- `counts` is for one photo, whatever `N` is.

> **Note:** Real libraries work this way because matrix products are the best tuned code on any computer. The price is memory: a pixel is stored once for each window over it.

## Coming Up With The Solution

### Example 1: one row of four pixels

Take the pixels `2 7 1 8` and a kernel `1 3` with bias 0. The columns are `2 7`, `7 1`, `1 8`. The product gives 2 + 21 = 23, 7 + 3 = 10 and 1 + 24 = 25. The counts are 1, 2, 2, 1, which add up to 6, the size of the table.

**Why this example?** It is small enough to see that the counts add up to the size of the table.

### Brute force

Loop over photos, kernels, places and kernel cells. The largest test needs about 49 million products: seconds in a plain loop, a moment as one matrix product.

### Optimal

Read the padded photo as one long row. A window place has a start position and a kernel cell has an offset, so a table of `offset + start` holds every position. Pick with it from all photos and channels at once. Move the axes to channel, cell, photo, place and reshape. Multiply the kernels, one a row, by this table. The first axis of the product is the kernel, so reshape to `(M, N, oh, ow)` before swapping. Tallying the positions of the table gives the cover.

## Writing The Solution

Read the input, call `layer_by_columns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N M oh ow C kh kw), in one matrix product, and the extra space is O(C kh kw N oh ow).

Common mistake: Using reshape to swap photos and kernels. Reshape only cuts the same sequence again; moving axes needs a transpose.

**Build the position table once, and picking, multiplying and counting all come from it.**
