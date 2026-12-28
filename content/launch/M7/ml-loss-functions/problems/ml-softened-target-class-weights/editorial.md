## Problem

**Find the class-weighted loss against softened labels, and the lowest value it could ever have.**

```text
Input            Output
2                0.831777 0.674802
1 2 0.20         1.098612 0.000000
1.00 3.00
0
0.00 0.00
2 3 0.00
2.00 1.00 5.00
0 2
0.00 0.00 0.00
4.00 4.00 4.00
```

The weighted target of the only pot is 0.9 and 0.3. Equal chances cost 0.831777, and the best chances, 0.75 and 0.25, still cost 0.674802.

## Understand The Problem

- The soft part goes to all glazes, so the labelled one keeps a little more than `1 - soft`.
- A weight belongs to a glaze, and here every glaze of a row takes part.
- Only the weights of the labels go into the divisor.

> **Note:** Without the floor a training log misleads. A loss stuck at 0.67 looks bad, but it is perfect if the floor is 0.67.

## Coming Up With The Solution

### Example 1: two unlike weights

Take k = 2, soft 0.5, label 1, weights 4 and 1. The target is 0.25 and 0.75, so the parts are 1 and 0.75 and their sum is 1.75. The best chances are 0.571 and 0.429: the best guess is not even the label.

**Why this example?** It shows that the weights move the lowest point, so the target itself is not the best answer.

### Brute force

Loop over pots and glazes, build each target and add the terms. That is correct, but 100,000 logits in plain Python are slow at every training step.

### Optimal

Subtract the largest logit of each row, then take log-chances without ever forming a tiny chance. Fill a table with `soft / k`, add `1 - soft` at the labels, and multiply by the weights to get $a$. The loss is $-\sum a \log p$. For the floor write $a = A \cdot r$, where $r$ adds up to 1. A cost $-\sum r \log p$ is smallest at $p = r$, so the pot's floor is $\sum a \log(A / a)$.

## Writing The Solution

Read the input, call `softened_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: Using the softened target as the best chances. That holds only when all weights are equal.

**The target you write down decides how low the loss can go.**
