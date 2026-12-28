## Problem

**From the settings of a layer, work out the size of its output and the count of its learned numbers, or say that it cannot exist.**

```text
Input                           Output
3                               16 36 368
3 8 32 40 5 3 2 1 2 0 1 2 1 1   impossible
6 4 7 7 3 3 1 1 0 0 1 1 3 0     impossible
6 9 7 7 3 3 1 1 0 0 4 1 3 0
```

In the first case the rows have 31 free places and stride 2, so 15 more positions follow the first one: 16. The 8 outputs have 3 · 15 weights and one bias each, 368 in all.

## Understand The Problem

- Padding is added on both sides, so it counts twice.
- Rows and columns are worked out one by one with the same formula.
- The image size changes the output size, never the number of weights.

> **Note:** That last point is why these layers are so small: the same weights are used at every position.

## Coming Up With The Solution

### Example 1: one side by hand

Side 12, kernel 4, pad 1, dilation 2, stride 3. The padded side has 14 places. The kernel reaches over 2 · 3 + 1 = 7. Free room is 14 - 7 = 7. Two strides of 3 fit in 7, so there are 3 positions, and 1 place is left over.

**Why this example?** All four settings change the answer here, and the leftover place shows the rounding.

### Brute force

Step the kernel along the side and count, then add up weights over all pairs of channels. With 4096 channels on both ends that is 16 million pairs for one case.

### Optimal

The first position uses up the reach of the kernel. What remains is the free room, `n + 2 * p - d * (k - 1) - 1`. If it is negative, nothing fits. Otherwise each stride inside it gives one more position. One output channel reads `c_in / groups` channels, with `kh * kw` weights for each; multiply by `c_out` and add `c_out` biases.

## Writing The Solution

Read the input, call `layer_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: Checking the size only after the division. A room of -1 with stride 3 becomes 0 when it is rounded towards zero, and an impossible layer gets a size of 1.

**Free room, whole strides, plus one; and weights belong to pairs of channels, not to places.**
