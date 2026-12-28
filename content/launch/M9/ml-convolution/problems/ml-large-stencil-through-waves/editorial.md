## Problem

**Slide stencils of a hundred pixels and more over a bordered photo without paying for every pixel of the stencil at every place.**

```text
Input               Output
1                   1 2 2
1 3 3 1 2 2 0 2     7.000000
1 2 0 0 1 3 2 0 1   4.000000
1 0 2 1
0 0 1
0 1 0
```

The four products at row 0, column 1 add up to 7; the fast way must give the same number up to rounding.

## Understand The Problem

- The border belongs to the photo before anything slides.
- Every stencil has its own part for each channel, and the channels are added.
- The stencil is not flipped.

> **Note:** Small kernels stay with the direct way: for 3 by 3 the transforms cost more than they save.

## Coming Up With The Solution

### Example 1: four pixels and two weights

Slide `1 3` over `2 0 1 4`. The places are 2 + 0 = 2, 0 + 3 = 3 and 1 + 12 = 13. With transforms of size 4 you get four numbers: 2, 3, 13 and 4 + 3·2 = 10. The last one reads past the end and meets the first pixel again. There the stencil does not fit, so it is dropped.

**Why this example?** It shows where the wrapped values land and why the first places are safe.

### Brute force

Add up the products at each place. With 81,000 stencil numbers and over 130,000 places per stencil this is more than 10 billion products.

### Optimal

Put the photo into an array with its border and take the two-dimensional transform. Fill each stencil with zeros on the right and below up to the same size and transform it too. Multiply the photo's transform by the conjugate of the stencil's, add over the channels, and transform back once a stencil. Every place where the stencil fits lies in the top left block of `oh` by `ow`; the wrapped values lie outside it.

## Writing The Solution

Read the input, call `wide_stencils`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((C + M C + M) S log S) with S = (H + 2 pad)(W + 2 pad), and the extra space is O(M C S).

Common mistake: Transforming at the size of the bare photo. A stencil that hangs over the right side then reads the left side instead of zeros.

**Sliding becomes a product among the waves, once there is room for the ends.**
