## Problem

**Read a test run with a growing rate: smooth the losses, cut where the run breaks and find the rate at which the loss falls fastest.**

```text
Input                  Output
1                      6 2 -4.000000000 -2.533333333
7 0.000001 1 0.5 4 1
8 8 1 2 0.125 2 30
```

The loss 30 breaks the run at step 6. Among steps 1 to 4 the smooth loss falls most around step 2, from 8 to 2.9333 over two units of the logarithm.

## Understand The Problem

- `kept` counts steps, so the last kept step is `kept - 1`.
- The step that breaks the run is thrown away too.
- `skip` is counted from the first kept step and from the last kept step.

> **Note:** The rate with the lowest loss is a poor choice. It lies next to the place where training breaks. The steepest place is safely before it.

## Coming Up With The Solution

### Example 1: three losses with beta 0.5

Losses 6, 3, 0. The weighted sums are 6, then 0.5 · 6 + 3 = 6, then 0.5 · 6 + 0 = 3. The sums of weights are 1, 1.5 and 1.75. The smooth losses are 6, 4 and 1.714. An average that starts from 0 and is not corrected would give 3, 3 and 1.5: the first loss would look like half of itself.

**Why this example?** It shows both running sums, and what goes wrong without the second one.

### Brute force

Write out the weights for every step. For 100,000 steps that is 5 billion products.

### Optimal

Going one step on multiplies every old weight by `beta` and adds one new loss with weight 1. So two numbers are enough: the weighted sum and the sum of weights. Keep the smallest smooth loss as well and stop at the first broken step. The logarithms lie at equal distances, so `np.linspace` between the logarithms of `lo` and `hi` gives them. Then all slopes are one subtraction of shifted arrays.

## Writing The Solution

Read the input, call `read_sweep`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Counting `skip` from the end of the whole record. After the cut the last kept steps are the ones where the loss begins to turn, and these must be left out.

**Smooth honestly, cut first, and only then look for the steepest place.**
