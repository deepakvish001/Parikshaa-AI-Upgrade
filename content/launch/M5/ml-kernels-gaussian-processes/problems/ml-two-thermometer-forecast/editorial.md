## Problem

**Given noisy readings, find the mean and variance of the true temperature at new hours, and the variance of a fresh reading there.**

```text
Input            Output
1                29.00000000 0.80000000 1.30000000
1 3 25 4 2 0.5   27.42612264 2.82278579 3.32278579
0                25.00000000 4.00000000 4.50000000
30
1
0 2 100
```

One reading of 30 with mean 25 is a surprise of 5. Its variance is 5, of which 4 is shared with the true temperature, so four fifths of the surprise is believed.

## Understand The Problem

- `noise[i]` and `extra` are variances already; do not square them.
- The error belongs to a reading, never to the true temperature.
- The variances do not depend on the values `y`, only on the hours.

> **Note:** Two readings at the same hour are fine: their errors keep the matrix safe to solve.

## Coming Up With The Solution

### Example 1: a cool morning

Mean 20, s = 3, one reading of 24 with error variance 1. The reading's variance is 4. At the same hour the mean is 20 + 3/4 times 4 = 23 and the variance is 3 - 9/4 = 0.75. A new reading with extra 1 has 1.75.

**Why this example?** One reading makes every step a plain fraction.

### Brute force

Solve the full system again for each hour asked for. With 500 readings and 10,000 hours that is a trillion steps.

### Optimal

The covariance of the readings is the same for all hours, so factor it once as a lower triangle times its transpose. Solve that triangle against the shared covariances of all hours together and against `y - mu`. The mean is a product of the two results, and the variance drop is the sum of squares down each column. Only the diagonal is needed, never the 10,000 by 10,000 matrix.

## Writing The Solution

Read the input, call `forecast`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3 + m n^2) and the extra space is O(n^2 + m n).

Common mistake: Adding error to the covariance between a reading and the true temperature, even at the same hour. The error is not part of the air.

**Learn from the surprise, trust by the variance, and add the error only when a thermometer is read.**
