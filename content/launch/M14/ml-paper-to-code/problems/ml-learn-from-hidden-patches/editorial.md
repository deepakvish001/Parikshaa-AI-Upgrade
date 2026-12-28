## Problem

**Compute the loss of a masked autoencoder on the hidden patches and its gradients for the encoder rows and the shared mask row.**

```text
Input            Output
1                1 0
1 2 4 1 2 50 1   5.07378886
1 2 5 5          1.58094733
3 4 5 5          3.16189466
0.9 0.2
2
1
0
0
1 0.5
0 1
1 0 0 -1
```

Only patch 0 is hidden. Its guess uses `e` with weight 1 and the kept row with weight 0.5, so the two gradients are 3.1619 and half of that.

## Understand The Problem

- Row `r` of `Z` belongs to the patch with the `r`-th smallest noise, not to the `r`-th kept patch of the image.
- The loss is averaged over the hidden patches of the whole batch.
- The mask row `e` stands in many places, in every image.

> **Note:** The variance divides by one less than the count, while NumPy's `var` divides by the count unless told otherwise. The small number stands inside the root.

## Coming Up With The Solution

### Example 1: three patches in a line

Noise 0.9, 0.5, 0.1 with two kept: the order is 2, 1, 0. So row 0 of `Z` goes to patch 2, row 1 to patch 1, and patch 0 gets `e`.

**Why this example?** The order of `Z` is the reverse of the patch order here, so filling from left to right would swap two rows.

### Brute force

Move every number of `Z` and `e` a little and compute the loss again. That is one full loss for every number, thousands of them for a real batch.

### Optimal

Cutting is a reshape to six axes, a swap of the two middle ones and a second reshape. A stable sort of the noise gives the kept numbers, and indexing with them puts `Z` in place. For the way back, set the error to zero on kept patches, scale it by 2 over the count, and multiply by the transpose of `A` on the right and the transpose of `S` on the left. The same kept numbers that placed `Z` now read its gradient. The gradient of `e` is the sum over all hidden places.

## Writing The Solution

Read the input, call `mae_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B N (N d + D d)) and the extra space is O(B N D).

Common mistake: Thinking that kept patches get no gradient because the loss skips them. They helped to guess the hidden ones.

**Whatever index scattered the rows going forward gathers their gradients going back.**
