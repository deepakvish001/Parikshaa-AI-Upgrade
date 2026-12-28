## Problem

**For each column, how far do the scaled test values move when the scaler has also seen the test rows?**

```text
Input   Output
1       4.641268 1.585786
2 1 2
2 5
4 5
9 8
```

In column 1 the value 9 is six spreads away for Asha, but only 1.358732 for Bharat, because 9 itself raised his mean and spread.

## Understand The Problem

- Only the test rows are scaled; the train rows are there to learn from.
- The sum of squares is divided by the number of rows, not by one less.
- A column of equal values uses the spread 1, and this is decided for each scaler on its own.

> **Note:** A student who is far from all others is the one you most want to notice. A scaler that has seen this student hides exactly that.

## Coming Up With The Solution

### Example 1: one odd electricity bill

Train 1 and 3, test 8. Asha: mean 2, spread 1, result 6. Bharat: mean 4, squares 9, 1 and 16, spread the root of 26/3, about 2.943920, result about 1.358732. The shift is about 4.641268.

**Why this example?** A single test row is enough to pull the whole scale.

### Brute force

Go through the columns with plain loops and work out both pairs of numbers. This is not slow, only long to write.

### Optimal

The work is the same twice, so put it into one helper: rows in, mean and spread of every column out. Give it the train rows, then the stacked rows. Scale the test rows with both, subtract, drop the sign and take the largest value down each column.

## Writing The Solution

Read the input, call `scaler_shift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) · d) and the extra space is O((n + m) · d).

Common mistake: Asking whether the spread is zero. For 0.1, 0.1, 0.1 rounding can leave a spread near 0.00000000000000001, and dividing by it gives a huge number. Compare the largest and the smallest value.

**Anything that is learnt, even a mean, is learnt from the train rows only.**
