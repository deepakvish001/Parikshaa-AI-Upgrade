## Problem

**Find how well a spread table describes the rows, and how that fit changes with each of its cells.**

```text
Input   Output
1       -1.918938533
2 1     0.500000000
1
1
3
1
```

The average squared distance is 2 and the spread is 1. The distance part wants a wider spread with strength 2, the determinant part wants a narrower one with strength 1; half the difference is 0.5.

## Understand The Problem

- Mirror cells are separate variables here, so nothing is doubled.
- The distances are measured from the given `mu`.
- `G` is symmetric all the same, because `S` is.

> **Note:** The slope is 0 exactly when the table equals the average scatter around the centre. That is why the scatter is the best table.

## Coming Up With The Solution

### Example 1: one reading, by hand

Rows 0 and 6, centre 0, spread 9. The average squared distance is 18. The inverse is 1/9, so the slope is half of 18/81 minus 1/9, that is 0.0556. It is above 0: the spread should grow towards 18.

**Why this example?** With one reading the tables become plain numbers and the fight of the two parts is easy to see.

### Brute force

Expand the determinants and add up every cell for every row. The work of the determinants grows like a factorial, so ten readings are already too many.

### Optimal

The log-determinant has the slope $S^{-1}$. In the distance part, a change $D$ of the table changes the inverse by $-S^{-1} D S^{-1}$, which gives $S^{-1} C S^{-1}$ with a plus sign after the minus in front. Solve once for all rows to get $y_i = S^{-1}(x_i - \mu)$; the average of $y_i y_i^\top$ is the first part. Subtract the inverse and halve.

## Writing The Solution

Read the input, call `fit_and_slope`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2 + d^3) and the extra space is O(n d + d^2).

Common mistake: Taking the log of the determinant. With 100 readings of spread 0.00001 the determinant is about 1 over a number with 500 digits, which the computer stores as 0.

**Two parts pull on the table, the scatter outwards and the determinant inwards.**
