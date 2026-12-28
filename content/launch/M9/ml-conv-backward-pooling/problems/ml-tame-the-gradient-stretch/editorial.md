## Problem

**Measure how much a layer can stretch a gradient, clip this stretch, and bring the layer back to small stencils.**

```text
Input           Output
2               4.00000000
1 1 1 2 1 2 3   2.50000000 0.50000000
3 1             3.00000000
1 1 1 2 1 4 2   3.00000000
2 1             1.64442719 0.69721360
                2.34164079
```

Stencil 3 1 on two places gives 4 for equal numbers and 2 for opposite ones. Clipped at 3 they are 3 and 2, so the stencil is half the sum and half the difference: 2.5 and 0.5.

## Understand The Problem

- $A$ and $A^\top$ have the same singular values, so the largest stretch backward is the largest one forward.
- The clipped stencil fills the whole pattern; the cut makes it small again but not exactly calm.
- `after` belongs to the cut layer and may be above `bound`.

> **Note:** Repeating clip and cut brings the stretch closer to the bound. With zeros around the picture in place of wrap-round, the split into waves is only nearly true.

## Coming Up With The Solution

### Example 1: one channel, 4 places, stencil 1 1

The four waves get 2, 1 + i, 0 and 1 - i, with sizes 2, 1.414, 0 and 1.414. With bound 1 the first becomes 1, and 1 + i becomes 0.707 + 0.707i.

**Why this example?** It shows that only the size is clipped; the direction in the complex plane stays.

### Brute force

Decompose the full matrix. For 8 channels and 64 by 72 places it has 36,864 rows.

### Optimal

Shifts turn waves into multiples of themselves, so the layer sends each wave only to itself, with a matrix of `O` by `C` that mixes channels. The Fourier transform of the stencils gives these matrices, one batch decomposition clips them, and the inverse transform returns real stencils.

## Writing The Solution

Read the input, call `calm_layer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(O · C · n · m · (log(n · m) + min(O, C))) and the extra space is O(O · C · n · m).

Common mistake: Decomposing `w` reshaped to `O` rows. That number has no pattern size in it and is not the layer's stretch.

**What commutes with shifts falls apart into waves, and big matrices become many small ones.**
