## Problem

**Turn a batch of dreams into returns, a critic loss, an actor loss and the push each one gives its logits.**

```text
Input                 Output
1                     0.00000000 0.50000000 1.09861229 0.38034460 0.44346279 0.45871521
1 1 1 3 2             0.64872127
1 0.9 0.95 0.99 0.1
0.5
0
0 0 0
0 0 0
0 0 1
```

The return 0.648721 lies between the bins 0 and 1.718282, so the upper one gets 0.377541. All critic logits are equal, so every log chance is -log 3 and the loss is 1.098612 whatever the target.

## Understand The Problem

- The value at step `H` starts the backward walk but has no loss of its own.
- The scale is updated first and used at once.
- The percentiles look at all dreams together.

> **Note:** The critic's gradient for a row is softmax minus target, so no entry passes 1, even for a return of 10,000. A squared error would push 10,000 times harder than for a return of 1.

## Coming Up With The Solution

### Example 1: a return of 4 on far bins

The neighbours are 1.72 and 6.39. The lower gets (6.39 - 4) / 4.67 = 0.51, the upper 0.49, and 0.51 · 1.72 + 0.49 · 6.39 = 4.01, the return up to rounding. Split by logs, the lower would get 0.39 and the mean would be 4.56.

**Why this example?** It shows that the distances must be measured where the mean is taken.

### Brute force

Work out the K by K table of softmax derivatives for every row and add up K terms for every logit.

### Optimal

Decode all values at once, walk back over the steps for all dreams together, and clip the returns to the grid before looking for their left bin. The derivative tables collapse: softmax minus target for the critic; for the actor the scaled advantage times (softmax minus one-hot), plus `eta · pi · (log pi + entropy)`.

## Writing The Solution

Read the input, call `update`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(U B H (K + A + \log(B H))) and the extra space is O(B H K).

Common mistake: Letting the divisor go under 1. When rewards are rare the range is nearly 0 and the actor would chase noise.

**Before you trust a target, decode it: it must give the number back.**
