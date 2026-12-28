## Problem

**Repair the slopes of a two-layer network's first weights and bias.**

```text
Input     Output
1         1.250000
2 1 2 1   1.000000 1.000000
1         1.000000 -1.000000
-1        0.750000
2         -1.000000
3         -0.500000
1 -1
0.5 0
2
1
0
```

In row 1 only the first hidden number is above zero, in row 2 only the second. The broken program opened both in row 1 and none in row 2.

## Understand The Problem

- The loss is a mean over rows, so each slope is a mean over rows too.
- A closed hidden number gives no slope to its weights, in that row only.
- Exactly 0 counts as closed.

> **Note:** The checks that agreed were no proof. With one row, sum and mean are the same, and when slopes and Z share their signs the wrong gate is hidden.

## Coming Up With The Solution

### Example 1: one row, one of everything

x = 1, w1 = 2, b1 = 1, w2 = 3, b2 = 0, y = 10. Then Z = 3, P = 9, the error is -1. The slope back at H is -3. Z is above zero, so it passes: the slopes of w1 and b1 are both -3. The broken program stops it, since -3 is below zero.

**Why this example?** It is the smallest case with an open number and a slope below zero.

### Brute force

Visit row, hidden number and input one by one and add up. With 1500 rows, 60 inputs and 100 hidden numbers that is 9 million steps each way.

### Optimal

The maximum lets a nudge through only where its own input is above zero, so the gate is `z > 0`. The errors are divided by `n` right at the start, so the bias of the first layer needs a plain sum over the rows, just as `b2` has it.

## Writing The Solution

Read the input, call `loss_and_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * h * (d + m)) and the extra space is O(n * (h + m)).

Common mistake: Mending the gate with the inputs times weights only: the bias also moves Z across zero.

**The forward pass sets the gates, the backward pass only walks through them.**
