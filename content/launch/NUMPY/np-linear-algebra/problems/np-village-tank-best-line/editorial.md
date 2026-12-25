## Problem

**Which straight line has the smallest total of squared differences from the readings?**

```text
Input   Output
1       3.00000000 0.00000000 0.00000000
3
0 0
1 3
2 6
```

The three readings are on one line, so it fits with no error at all.

## Understand The Problem

- There are many readings but only two unknowns.
- A difference is measured up and down, at the same hour.
- The squares make big misses count much more than small ones.

> **Note:** the line need not pass through any reading.

## Coming Up With The Solution

### Example 1: readings that do not line up

Take the readings `(0, 2)`, `(2, 2)` and `(4, 8)`. The mean hour is 2 and the mean level is 4. The slope is the sum of `(h - 2)(y - 4)`, which is `4 + 0 + 8 = 12`, divided by the sum of `(h - 2)²`, which is `8`. So the slope is `1.5` and the start is `4 - 1.5·2 = 1`.

**Why this example?** the line through the first two readings would be flat and miss the third badly.

### Brute force

Compute the sums of `h`, `y`, `h²` and `h·y` in loops and use the school formulas. It is correct, but it only handles a straight line.

### Optimal

Write the problem as `X · [slope, start] ≈ litres`, where `X` has the hours in one column and ones in the other. `np.linalg.lstsq(X, litres, rcond=None)` returns the best two numbers, and the same call works for more columns. The total is then `np.sum((litres - X @ coef) ** 2)`.

## Writing The Solution

Read the input, call `best_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per case and the extra space is O(m).

Common mistake: forgetting the column of ones, which forces the line through zero.

**More equations than unknowns means least squares, and the ones column gives the line its start.**
