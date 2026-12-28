## Problem

**Follow a point from noise to clean data with few calls of the noise model, on a grid of uneven steps.**

```text
Input                 Output
1                     1.00000000 0.50000000
1 1 1 1 1 1 0.5 1 0   1.93072279 4.00000000
1 2                   2.00000000
1                     2.00000000
```

One group without spread makes the prediction 2 everywhere. The rule then only shrinks the noise part from 0.795060 to 0.627271 and then to 0, so the walk ends exactly at 2.

## Understand The Problem

- The means are taken after each step, the last one included.
- The model is called at the start of a step, never at time 0.
- Only ratios of the weights matter.

> **Note:** Why predict clean data? Along the walk it changes slowly, and with a constant prediction the rule is exact for any step length.

## Coming Up With The Solution

### Example 1: one history step

Predictions 1.0 and then 1.6, steps of length 0.5 and then 1. The ratio r is 0.5, so 1 / (2r) = 1 and D = 2 · 1.6 - 1.0 = 2.2. The line rises 1.2 for each unit of lambda, and half of the new step is 0.5: 1.6 + 0.6 = 2.2.

**Why this example?** It shows the formula as a line drawn to the middle of the new step.

### Brute force

Three nested loops over points, groups and numbers for each call: about 40 million rounds, well over the limit in plain Python.

### Optimal

Between two times the exact solution is the shrunk point plus an integral of the prediction over lambda. A constant prediction gives the first-order rule, a straight line the second-order one. Get alpha and lambda from the closed forms, solve the quadratic for the times in the form 2q / (b0 + root), and move all points as one matrix. In the last step the old point's weight is 0 and the prediction's weight is 1.

## Writing The Solution

Read the input, call `sample`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B K d M) and the extra space is O(B (K + d)).

Common mistake: Turning the ratio round. With equal steps it is 1 and nobody notices; with uneven steps the line is carried to the wrong place.

**Halve the steps and the error of this rule falls about four times: check that before you trust your code.**
