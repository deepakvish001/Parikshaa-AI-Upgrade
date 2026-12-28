## Problem

**Repair a program that works out the logistic loss with a penalty and its slopes, so that each student's chance meets only that student's result.**

```text
Input                Output
1                    0.684483795 0.193773360
3 2 0.10             0.497725245 0.223154808
0.000 1.000 -1.000
1.000 0.000 1
2.000 1.000 0
0.000 2.000 0
```

The misses of the three students are -0.268941, 0.731059 and 0.119203. Weighted with the clues, averaged, and with the penalty added they give 0.497725 and 0.223155.

## Understand The Problem

- The miss of a student is the chance minus the student's own result.
- The base takes the plain mean of the misses and no penalty.
- `y` arrives as a column, the scores as a flat array.

> **Note:** The slope for the base was right by luck. The mean of all n · n differences is the mean chance minus the mean result, and that is also the mean of the n true misses.

## Coming Up With The Solution

### Example 1: two students

The chances are 0.9 and 0.2, the results 1 and 0. The true misses are -0.1 and 0.2. The broken program makes four numbers: 0.9 - 1, 0.2 - 1, 0.9 - 0 and 0.2 - 0. Their mean is 0.05, the same as the mean of -0.1 and 0.2. But each clue now meets the mean result 0.5 and not the student's own.

**Why this example?** It shows why one number survives and why swapped results change nothing.

### Brute force

One student at a time with plain numbers cannot mix up shapes. It takes n · d steps, 80,000 at the limits, and is a good way to test the fast version.

### Optimal

The scores `b + X @ w` have shape `(n,)`, and `y` has shape `(n, 1)`. NumPy stretches both into a table of shape `(n, n)`. Turn the scores into a column at once: then the chances, the misses and the product `y * z` are columns too, and the loss is repaired in the same place. The slopes are the transposed clues times the misses, over $n$, plus `lam * w`.

## Writing The Solution

Read the input, call `loss_and_pull`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n).

Common mistake: Repairing only the line with the misses. The product `y * z` in the loss makes the same table, and a mean hides it well.

**When labels can be swapped for free, look at the shapes before the formulas.**
