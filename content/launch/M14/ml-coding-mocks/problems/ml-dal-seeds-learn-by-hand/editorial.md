## Problem

**Train a network with one hidden layer by plain steps and report every loss and the final share of right picks.**

```text
Input           Output
1               0.693147 0.197223
2 1 1 2 1 1 0   1.000000
1
-1
0 1
0
0
2 0
0 0
```

All scores are 0 at first, so the loss is log 2 = 0.693. Only `w1` has a slope that is not 0; after the step it is 1, and both seeds are sorted right.

## Understand The Problem

- With `steps` = 0 there is one loss and no move.
- The penalty is part of every printed loss and of the slopes of the two tables.
- The share comes from the weights after the last move.

> **Note:** A good first test: with all scores equal, the loss without penalty must be the log of the number of kinds. If your first number is far from that at small weights, look at the forward pass.

## Coming Up With The Solution

### Example 1: one seed, scores 0 and 0

The shares are 0.5 and 0.5 and the right kind is 1. The slopes for the scores are 0.5 and -0.5. With rate 1 the bias moves to -0.5 and 0.5, and the share of kind 1 rises to 0.731.

**Why this example?** It shows the last layer alone: what is too high goes down, the right one goes up.

### Brute force

Loops over seeds, hidden numbers and measurements. With 1500 seeds and 200 steps that is over 300 million small steps.

### Optimal

Go forward and keep `H`. The error is `P` minus 1 at the right kind, divided by `n`. Back through the old `W2` and times `1 - H^2` it reaches the first layer. Each table's slope is its input, turned over, times the error behind it, plus `lam` times the table. Then move all four. For the log use the scores minus their row's largest one.

## Writing The Solution

Read the input, call `train_sorter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps * n * h * (d + c)) and the extra space is O(n * (h + c)).

Common mistake: Moving `W2` first and using it to find the slopes of `W1`.

**Forward once, back once, and only then move.**
