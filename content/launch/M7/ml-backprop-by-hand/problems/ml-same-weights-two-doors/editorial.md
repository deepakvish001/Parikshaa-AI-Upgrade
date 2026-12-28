## Problem

**Find the loss of all pairs and its gradient for one layer that reads both doors.**

```text
Input   Output
1       0.580026
1 2 1   0.639700
0 2     -2.406677
1 1     -0.883488
1
0
0
1
```

The mess door sends 0.639700 back to its score and the front door -1.523188; each is multiplied by what that door measured, and the two shares are added.

## Understand The Problem

- A positive pull rewards outputs that are close, a negative one outputs that are far apart.
- The loss is a mean over pairs, so every share carries `1 / n`.
- The bias is shared too: it needs both shares, like the weights.

> **Note:** The same rule covers every reuse of weights, however many times they are used.

## Coming Up With The Solution

### Example 1: one number used twice

Let u = 2w, v = 5w and L = (u - v)^2 at w = 1. The difference is -3 and L is 9. Through u the slope is 2 times -3 times 2 = -12. Through v it is 2 times 3 times 5 = 30. The sum is 18. Directly, L = 9w^2, and its slope at 1 is 18.

**Why this example?** It can be checked without backprop, and neither share alone is right.

### Brute force

Loops over pairs, outputs and inputs. With 800 pairs, 40 inputs and 800 outputs that is over 25 million places, too slow in plain Python.

### Optimal

Run the layer on both inputs. The gradient for `U` is twice the difference times the pull over `n`; for `V` it is the same with the other sign. Multiply each by its own tanh slope, take the matrix product with its own input, and add.

## Writing The Solution

Read the input, call `shared_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d * m) and the extra space is O(n * m).

Common mistake: Treating the second output as a fixed number. The loss still looks fine, but the gradient is only half of the story.

**A weight used twice hears from both places, and the gradients add.**
