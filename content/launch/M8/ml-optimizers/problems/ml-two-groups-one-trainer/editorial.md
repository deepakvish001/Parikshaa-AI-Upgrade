## Problem

**Put every array in the group of the first rule that fits, then train each group with its own settings.**

```text
Input                  Output
1                      1 0.43875000 1.35250000
3 2 2                  0 0.82500000
dim 1 0.1 0 0.5        -1 4.00000000 5.00000000
start head 0.5 0.1 0
1 0.5
head.weight 2 1 2
1 2
1 0
0 2
head.bias 1 1
1
1
1
stem.weight 2 2 1
4 5
1 1
1 1
```

`head.bias` fits both rules but belongs to rule 0, `head.weight` belongs to rule 1, and `stem.weight` fits nothing and stays as it was.

## Understand The Problem

- A group number is the place of the rule in the list, not a count of the groups in use.
- The number of axes is not the number of long axes: `(1, 2)` has 2.
- The factor of a step changes every group's rate by the same share.

> **Note:** Real training code has the same trap. When a wide rule stands above a narrow one, the narrow one never gets an array, and nothing warns you.

## Coming Up With The Solution

### Example 1: one weight, two steps

Weight 2, rate 0.1, decay 0.5, beta 0.9, gradients 1 and 1, factors 1. Memory 1, weight 2 - 0.1 · (1 + 1) = 1.8. Memory 1.9, weight 1.8 - 0.1 · (1.9 + 0.9) = 1.52.

**Why this example?** The second step shows that the decay is measured on the new weight 1.8, while the memory holds only gradients.

### Brute force

Keep flat lists and update one number at a time. The answer is right, but Python handles each of the 60,000 numbers by itself.

### Optimal

Names and shapes do not change, so find each group once, before the first step, and stop at the first match. Copy the weights and make one memory of zeros for each array. In each step skip the frozen arrays, update the memory with the bare gradient, and take the step with the decay added outside. Every operation works on a whole array, whatever its shape.

## Writing The Solution

Read the input, call `train_in_groups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r p + T N) and the extra space is O(N).

Common mistake: Adding the decay to the gradient before the memory. With beta 0.9 each bit of decay then comes back in the next steps, and the weights shrink far too much.

**Decide the group once by the first match, then let one loop serve every group.**
