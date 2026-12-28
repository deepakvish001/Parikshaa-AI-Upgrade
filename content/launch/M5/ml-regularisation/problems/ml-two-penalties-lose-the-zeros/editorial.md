## Problem

**Repair a training loop with two penalties, so that useless weights are exactly 0 and the end does not depend on the step size.**

```text
Input              Output
1                  0.840000000 0.000000000
2 2 2 0.5 0.25 2   1 2.600900000
2 0
0 2
4 0.5
```

The second weight is pushed to 0.125 by each move, and 0.25 is taken off, so it stays at 0. The first weight goes 0, 0.6, 0.84.

## Understand The Problem

- Rule 1 uses the slope of the error only, without any penalty.
- Rule 2 treats every weight alone, because its sum has no mixed parts.
- The last thing done to the weights must be the shrinking.

> **Note:** Moving against the slope of the whole cost, with the sign of the weight for the first penalty, also gets near the answer. It just never lands on 0: it jumps from one side to the other.

## Coming Up With The Solution

### Example 1: one weight by hand

v = -1, s = 0.5, a = 0.4, b = 2. Take off 0.5 · 0.4 = 0.2: -0.8 is left. Divide by 1 + 0.5 · 2 = 2: the new weight is -0.4. With v = 0.15 nothing would be left, so the weight is 0.

**Why this example?** It uses both penalties and a negative weight, and shows when 0 comes out.

### Brute force

For each weight try the best positive point, the best negative point and 0, and compare their prices. This is right, but it runs in plain loops over all rows.

### Optimal

On the positive side the slope of rule 2 is `(u - v) / s + a + b·u`. It is 0 at `u = (v - s·a) / (1 + s·b)`, and if this is not positive, 0 wins. The negative side is the mirror image. So the amount taken off is `s·a`, and it is taken off after the move.

## Writing The Solution

Read the input, call `train_two_penalties`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · n · d) and the extra space is O(n + d).

Common mistake: Repairing only one fault. The right order with the full penalty keeps nearly everything at 0; the right size in the wrong order brings the small numbers back.

**Move by the error, then shrink by the step's share of the penalty.**
