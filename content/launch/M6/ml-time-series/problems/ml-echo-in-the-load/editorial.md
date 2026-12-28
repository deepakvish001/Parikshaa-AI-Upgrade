## Problem

**Measure how the series agrees with its own past, find the weights that explain this, and step ahead with them.**

```text
Input       Output
1           0.400000 -0.100000
5 2 2       0.523810 -0.309524
1 2 3 4 5   3.738095 2.767574
```

The echo at one hour is 0.4 and at two hours -0.1. The weights 0.523810 and -0.309524 are not the same as the echoes, because the hour two back also acts through the hour between.

## Understand The Problem

- One mean and one lower sum serve all shifts.
- The nearest hour goes with the first weight.
- Later forecasts stand on earlier ones and move back towards the mean.

> **Note:** Check for equal loads with the smallest and the largest value. The mean of ten times 0.1 may differ from 0.1 in the last digit, and then the lower sum is tiny but not 0.

## Coming Up With The Solution

### Example 1: a fan switched on and off

Loads 2, 4, 6, 4, 4 with order 1. The mean is 4 and the distances are -2, 0, 2, 0, 0, with squares summing to 8. The products of neighbours are all 0, so r1 and the weight are 0 and every forecast is 4.

**Why this example?** The loads are not equal and still have no echo at one hour. The best guess is then the mean.

### Brute force

Plain loops add `n` products for each of up to 1000 shifts. With 100,000 loads that is about 100 million products, too slow in plain Python.

### Optimal

Take the mean away once. The sum for shift `k` is the dot product of the array without its first `k` values and the array without its last `k`. The entry of the matrix in row `k` and column `j` depends only on their distance, so index the echoes with a table of distances. Solve once. Then keep the distances in one array and let each forecast be a dot product with the last `order` of them.

## Writing The Solution

Read the input, call `echo_forecast`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n p + p^3) and the extra space is O(n + p^2).

Common mistake: Dividing each upper sum by its own number of terms. The echoes at long shifts then grow, and the equations may even give forecasts that run away.

**The echo tells how the hours agree; only the equations tell which hour does the work.**
