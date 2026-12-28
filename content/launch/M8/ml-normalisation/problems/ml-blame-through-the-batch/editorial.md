## Problem

**Carry the gradient of the loss back through a layer whose mean and variance come from the batch itself.**

```text
Input      Output
2          -0.99493719
2 1 0.01   1.00000000
3.0        0.01522554
1.0        -0.01522554
1.0        0.00000000 0.00000000
2.98       3.00000000 5.00000000
1.0        0.00000000 0.00000000
0.0
1 2 0.01
2.0 -1.0
0.5 0.5
4.0 7.0
3.0 5.0
```

In case 1 the direct road alone would give row 1 a gradient near 3. The roads through the mean and the variance take back almost all of it, as two rows always level to about -1 and 1.

## Understand The Problem

- `grad_y` belongs to the loss of the whole batch, so sums stay sums.
- With one row the gradient of `x` is 0.
- eps sits inside the root, also on the way back.

> **Note:** The gradients of a column always add up to 0: moving all rows together changes nothing. That is a quick test of any backward code.

## Coming Up With The Solution

### Example 1: rows 0 and 2, blame 1 and 0, eps so small that it does not count

Mean 1, root 1, z = (-1, 1), gamma 1. The mean of the blame is 0.5. The mean of blame times z is -0.5. Row 1: 1 - 0.5 - (-1)(-0.5) = 0. Row 2: 0 - 0.5 - (1)(-0.5) = 0.

**Why this example?** Two rows are the smallest batch, and all three roads can be seen to cancel.

### Brute force

Nudge each input and follow the change through every row. That is N times N steps a column, 400 million for 20,000 rows.

### Optimal

Let g be the blame at z. The straight road gives g over the root. The road through the mean takes off the column average of g. The road through the variance takes off z times the column average of g times z. One pass over the column gives both averages.

## Writing The Solution

Read the input, call `blame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N · D) and the extra space is O(N · D).

Common mistake: Holding the mean and the variance still. The code runs and training even moves, but in a wrong direction.

**A shared statistic collects blame from all rows and hands it back to all rows.**
