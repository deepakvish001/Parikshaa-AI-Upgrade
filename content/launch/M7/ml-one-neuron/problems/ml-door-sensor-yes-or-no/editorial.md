## Problem

**Work out the score of every moment and open the door when the score is zero or more.**

```text
Input     Output
2         1 0 1
3 2 -5    2
2 1       0
2 1       0
1 2
3 0
1 3 4
-1 -2 0
3 1 9
```

The first moment gives 2 · 2 + 1 · 1 − 5 = 0, and zero opens the door. The second gives −1 and the third gives 1.

## Understand The Problem

- Each row of `X` is one moment, and all moments share the weights and the bias.
- The step forgets the size of the score: 1 and 1000 both give `1`.
- The second answer is the number of ones in the first.

> **Note:** The weighted sum has to reach minus the bias before the door opens. With bias −5 the sum must be at least 5, so a lower bias makes a stricter door.

## Coming Up With The Solution

### Example 1: a lift door

Weights 3 and −2, bias −1. Readings 1 and 1 give 3 − 2 − 1 = 0, so it opens. Readings 1 and 2 give −2, so it stays shut.

**Why this example?** One score lands exactly on zero, the only place where two careful people could disagree.

### Brute force

Loop over the moments, build each score sensor by sensor and compare it with zero. It takes `n · d` steps.

### Optimal

`X @ w + b` makes all scores in one line. Comparing that array with zero gives one `True` or `False` for each row, `astype` turns them into ones and zeros, and their sum is the count.

## Writing The Solution

Read the input, call `door_opens`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n).

Common mistake: Writing `z > 0`. Whole numbers hit zero often, and each time the door would stay shut although the rule says open.

**Score first, then ask only one thing: is it zero or more?**
