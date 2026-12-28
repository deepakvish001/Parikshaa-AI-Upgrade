## Problem

**Train a linear classifier on frozen features and name the class of unseen rows, right at least 90 times out of 100.**

```text
Input         Output
2             0 1 0
6 3 2 2       0
1 5000
2 5100
3 5050
7 5020
8 5090
9 5060
0 0 0 1 1 1
2.5 5080
8.5 5010
1.5 5030
4 1 1 2
-3
-1
1
3
1 1 0 0
2
```

The second column is large but tells nothing; along the first one class 0 lies near 2 and class 1 near 8.

## Understand The Problem

- Only the bar counts: any method that reaches it is accepted.
- The columns have very different units, so raw numbers mislead every step.
- One unseen photo has no useful mean or spread of its own.

> **Note:** A probe on weak features stays weak however long it trains. That is the point: it measures the frozen model, not the line.

## Coming Up With The Solution

### Example 1: two columns that move together

Class 0 has rows (0, 1) and (6, 7), class 1 has (1, 0) and (7, 6). The class means are (3, 4) and (4, 3), close together, while the rows run from 0 to 7. For the new row (7, 8), the difference of its columns is −1 as in class 0, so the answer is 0.

**Why this example?** It shows that weights of opposite sign can cancel a strong shared movement.

### Brute force

Solve least squares against one-hot labels with the normal equations. It reaches the bar on small cases, but in plain Python the products over all rows are slow.

### Optimal

Subtract the training mean and divide by the training spread, with 1 in place of a spread of 0. Start softmax regression from zeros. In every step take the probabilities, subtract the one-hot labels, multiply by the features and divide by `n`. Shared movement makes one direction very steep and the useful one flat, so choose the step by the steepest direction and add momentum. After 800 steps take the largest score.

## Writing The Solution

Read the input, call `probe`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s (n + m) D K) for s steps and the extra space is O((n + m) D).

Common mistake: Scaling the unseen rows with their own numbers. If all show one crop, their mean is moved to the middle and the crop is lost.

**Fit the scale and the line on the training rows, then change nothing.**
