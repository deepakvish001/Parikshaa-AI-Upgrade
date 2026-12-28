## Problem

**Set a scale and a shift for every unit from one batch, then see what another batch gives with them.**

```text
Input   Output
1       0.50000000
2 1 2   -2.00000000
1 1 2   0.66666667 1.00000000
1       -1.00000000 0.00000000
3       2.50000000 2.50000000
5
2
3 0
```

The first layer gives 2 and 6. Scale 0.5 and shift -2 turn them into -1 and 1, with mean 0 and variance 1. The second layer hears 0 and 1, not 2 and 6.

## Understand The Problem

- The shift is added after the scale, so it is minus the mean times the scale.
- Each unit has its own two knobs.
- For the fresh batch mean 0 and variance 1 are not expected.

> **Note:** This work happens once, before training. After that the knobs are normal parameters which training may change.

## Coming Up With The Solution

### Example 1: one unit, three rows

Suppose a unit gives 1, 4 and 7. The mean is 4, the variance (9 + 0 + 9) / 3 = 6, the spread 2.4495. The scale is 0.4082 and the shift -1.6330. The outputs are -1.2247, 0 and 1.2247, and the next layer hears 0, 0 and 1.2247.

**Why this example?** The max cuts the negative part, so the next layer gets another mean and must be measured again.

### Brute force

Compute every output with loops over rows and units. With 8,000 rows and tens of thousands of weights that is hundreds of millions of products.

### Optimal

Keep one matrix for the batch and one for the fresh rows. At each layer multiply both by the weights. Take mean and spread along the rows from the batch only, replace a spread under the limit by 1, and compute the two knobs. Apply them to both matrices, take the max, and go on. One pass through the layers is enough, since a layer never changes an earlier one.

## Writing The Solution

Read the input, call `set_the_volume`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · weights) and the extra space is O(n · units).

Common mistake: Measuring all layers of the untouched network first. The knobs of layer 1 change what layer 2 hears, so those numbers are of no use.

**Set a layer, play it, and only then listen to the next.**
