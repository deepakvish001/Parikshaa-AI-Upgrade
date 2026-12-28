## Problem

**Learn from old water samples in mixed units and predict the answer of new ones, at least 90 of 100 right.**

```text
Input           Output
1               0 1 1 0
8 2 4
41000 0.010 0
40200 0.012 0
40800 0.011 0
39000 0.013 0
40900 0.030 1
40100 0.028 1
39100 0.029 1
40000 0.031 1
40950 0.009
39050 0.032
40500 0.030
39500 0.010
```

The first column is about 40000 in both groups; only the second, near 0.01 or near 0.03, decides, so the answers are 0 1 1 0.

## Understand The Problem

- The bar holds for every case alone, not for the whole file.
- The new samples may all have the same answer, so their own mean says nothing.
- A column that never changes must not break the program.

> **Note:** With an offset that carries the cut, a case with few safe samples needs no special treatment.

## Coming Up With The Solution

### Example 1: one column 1, 2, 3 for answer 0 and 7, 8, 9 for answer 1

The mean is 5 and the spread 3.11, so the column becomes -1.29, -0.96, -0.64, 0.64, 0.96, 1.29. The first update of size 1 gives the weight 0.48 and the offset 0. A new value 8.5 becomes 1.13, its sum is 0.54, above 0: predict 1.

**Why this example?** One step of size 1 already points the right way, because the column has a round scale.

### Brute force

Least squares on scaled columns with a cut moved by hand also reaches the bar. It costs $d^2$ work a row, which is fine for 8 columns and heavy for thousands of them.

### Optimal

On raw columns the curvature of the loss grows with the square of the unit, so columns of 40000 and 0.02 give a valley with a ratio near $10^{12}$ between its steepest and its flattest direction. Take mean and spread of each column from the old samples, put 1 for a spread of 0, and scale both tables with them. Now all directions are about equally steep, and 800 steps of size 1 on the logistic loss are enough. The sign of the sum is the prediction.

## Writing The Solution

Read the input, call `predict_unseen`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · n · d) and the extra space is O(n · d).

Common mistake: Scaling the new samples by their own mean. If all of them are safe, half of them land on the wrong side.

**Make the valley round before you walk, and never let the new rows change the units.**
