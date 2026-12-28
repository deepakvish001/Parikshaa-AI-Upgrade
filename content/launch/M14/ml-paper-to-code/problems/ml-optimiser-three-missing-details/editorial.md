## Problem

**Find the one of eight readings of an optimiser that gives the reported losses, then use it to predict other losses.**

```text
Input                   Output
1                       1.26602635 0.31932247 1.25429988 0.30658088 0.85756884 0.00000000 0.81906644 0.03662016
1                       5
0.1 0.5 0.9 0.1 0.5     2.90181108 1.30482997
2                       2.14229154
1
3
2 1 2
2.90181108 1.98935834
2
1 3
```

Reading 5 (raw, outside, decoupled) gives 2.90181108 after step 1, as reported; the nearest other reading is 0.0366 away. Going on to step 3, it gives the loss 1.30482997.

## Understand The Problem

- A reported loss is the plain loss after the step, without the decay penalty.
- The asked steps can lie before, between or after the reported ones, so run the winner again from `x0`.
- Numbers are accepted within `0.000001`, relative to values over 1.

> **Note:** The details matter most at different times: the correction in the first steps, epsilon when gradients are small, the decay after many steps. One early loss can look nearly the same for two readings.

## Coming Up With The Solution

### Example 1: one step by hand

Take a = 1, b = 0, x = 2, lr 0.1, both rates 0.9, eps 0.01, decay 0.5, reading 1 (corrected, outside, decoupled). The gradient is 2, m = 0.2 and v = 0.4. Corrected they are 2 and 4, so the move is 2 / 2.01 = 0.995025. The new x is 2 - 0.0995025 - 0.1 = 1.8004975 and the loss 1.620896.

**Why this example?** With coupled decay the gradient would be 3 and the quotient 3 / 3.01, almost the same size: the division hides the decay.

### Brute force

Follow each of the eight readings with a loop over steps and parameters. That is 16 million slow steps at the largest size.

### Optimal

Write the step on whole arrays with three flags. Run codes 0 to 7 up to the last reported step, keep the loss after every step, and take the largest difference at the reported steps. The smallest gap names the reading. Run it once more up to the last asked step.

## Writing The Solution

Read the input, call `reproduce_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(8 * K * d) and the extra space is O(K + d).

Common mistake: Writing the corrected averages back into the stored ones, or taking the decoupled decay from the already moved x. Then no reading fits, and the smallest gap names a wrong one with confidence. Always look at the size of the best gap.

**When a text leaves k choices open, let the reported numbers choose, and check that the winner fits to the last digit.**
