## Problem

**Build the layer that undoes the direction, not the effect, of a sliding stencil: from the small sketch to a photo of the given size.**

```text
Input         Output
2             8.00 15.00 20.00
1 1 1 2 1 2   impossible
1 2 0 1 1 3
2 5
3 4
1 1 2 1 2 1
1 1 0 0 2 1
6
7
1
1
```

The stencil stands at two places. The 2 gives 2 · 3 to a zero outside the photo, which is lost, and 2 · 4 = 8 to pixel 0. The 5 gives 15 and 20.

## Understand The Problem

- The rule with `v` says that `y` is the transposed matrix of `A` times `x`.
- Padding becomes cutting: what lands on the zeros is thrown away.
- With a step of 2 or more, several photo sizes have the same sketch size.

> **Note:** `y` is not the photo that made the sketch. It is what the gradient of a convolution does, used as a layer going forward.

## Coming Up With The Solution

### Example 1: one row, stencil 1 2 1, step 2

Sketch 3 5, no zeros. The first number gives 3 6 3 at places 0 to 2, the second gives 5 10 5 at places 2 to 4. Place 2 gets both: 3 6 8 10 5. A photo of 6 pixels has the same sketch size, so with size 6 one 0 follows.

**Why this example?** It shows an overlap that adds up and a pixel that no stamp reaches.

### Brute force

For each photo pixel go over all sketch places and ask whether they read it. That is the number of pixels times the size of the sketch.

### Optimal

Compare the size formula with `H` and `W` first. Then take a sheet with the zeros still around it. For each stencil place `(e, f)`, mix the channels with one matrix product and add the whole result with a stride. Cut the photo out at the end.

## Writing The Solution

Read the input, call `way_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(kh · kw · C · B · H · W) and the extra space is O(B · (HB + 2ph) · (WB + 2pw)).

Common mistake: Filling leftover rows with zeros after the cut. With padding, the stamps do reach into them.

**The way back gives each number to exactly the places it was read from, with the same weights.**
