## Problem

**Find the loss, the accuracy and the gradient of a linear reward model on pairs where one answer was picked.**

```text
Input        Output
1            0.72009485 0.50000000
2 2          0.30592783 0.11920292
1.00 -0.50
2 0
1 2
0 2
1 2
```

The margins 2 and -1 give losses 0.126928 and 1.313262, mean 0.720095. One pair of the two has a margin above 0.

## Understand The Problem

- Only the difference between the two scores counts. Adding 100 to every score changes nothing.
- The accuracy sees the sign of the margin, the loss also its size.
- A gradient step goes against the gradient, so the weights move towards the picked answers.

> **Note:** The same formula is logistic regression on the row differences, with every label equal to 1 and no constant term.

## Coming Up With The Solution

### Example 1: one pair by hand

Let `w = 2`, the picked answer 1 and the other 0. The margin is 2, the loss log(1 + exp(-2)) = 0.126928, the pull 0.119203, and the gradient -0.119203. Swap the answers: the margin is -2, the loss 2.126928 and the gradient 0.880797.

**Why this example?** It shows that the same pair turned round pulls about seven times harder.

### Brute force

Loop over pairs and features, and pick a safe form of the loss by the sign of each margin. It is right, only slow in Python.

### Optimal

Let `diff = good - bad`. One product gives all margins. The loss of a pair is log(exp(0) + exp(-m)), which `logaddexp` finds without a big power. The derivative in `m` is minus the sigmoid of `-m`, so the gradient is minus the mean of that number times the row of `diff`.

## Writing The Solution

Read the input, call `pair_lesson`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n d).

Common mistake: Writing the loss as the log of a finished sigmoid. For a margin of -1000 the sigmoid is stored as 0 and its log is minus infinity.

**Work with the margin and stay in logs until the end.**
