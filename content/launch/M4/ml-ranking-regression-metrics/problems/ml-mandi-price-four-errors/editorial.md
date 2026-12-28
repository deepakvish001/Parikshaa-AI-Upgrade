## Problem

**Measure the guesses in four ways: usual miss, mean square, its root, and the gain over always saying the mean.**

```text
Input                 Output
2                     50.000000 5000.000000 70.710678 0.600000
4                     10.000000 300.000000 17.320508 0.000000
2000 2200 2100 2300
2100 2200 2000 2300
3
1500 1500 1500
1500 1530 1500
```

Two misses of 100 in four days give MAE 50. Their squares give MSE 5000 and RMSE 70.71, larger than MAE because the misses are not equal. Against a spread of 50000 the squares, 20000, leave R2 at 0.6.

## Understand The Problem

- MAE and RMSE are in rupees, MSE is in squared rupees, and R2 has no unit.
- Equal true prices need their own rule, because the spread is 0.
- The prices come as `int32`, which ends at 2147483647.

> **Note:** RMSE is never below MAE. A wide gap between them says that a few days went very wrong.

## Coming Up With The Solution

### Example 1: three days of tomatoes

True prices 40, 50, 60 and guesses 43, 50, 54. The misses are 3, 0, -6. The sizes add up to 9, so MAE is 3. The squares add up to 45, so MSE is 15 and RMSE is 3.87. The mean price is 50 and the spread is 100 + 0 + 100 = 200, so R2 is 1 - 45/200 = 0.775.

**Why this example?** One miss is twice the other, yet it brings 36 of the 45 squares.

### Brute force

Walk over the days in a loop and keep the running sums. It takes 50,000 steps at most and is right, but Python handles every price as a separate object.

### Optimal

Change both arrays to `float64` first. Subtract once to get the misses; their sizes and squares are whole-array steps. Check with the smallest and largest true price whether all are equal. If not, divide the mean square by the mean squared distance from the mean price.

## Writing The Solution

Read the input, call `four_errors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Squaring in `int32`. A miss of 50000 rupees should give 2500000000, but the result wraps around to a negative number, and no error is shown.

**One array of misses gives all four numbers, if its type has room for the squares.**
