## Problem

**Choose the strength whose forecasts are best on rows left out one at a time, then forecast the new seedlings with it.**

```text
Input           Output
1               1.000000 2.250000
4 1 2 2 1.000   7.000000 3.000000
1.000 3.000
1.000 8.000
1.000 8.000
9.000 2.000
9.000 2.000
1.000
9.000
```

Twins at light 1 and twins at light 9 do not affect each other. With strength 1 the left-out residual is 1.5, so the error is 2.25.

## Understand The Problem

- The mean comes from all rows, once. It goes off before solving and comes back in every forecast.
- The strength is chosen by left-out rows, but the last model uses all rows.
- When errors tie, the largest strength wins, the calmer curve.

> **Note:** The error on rows already seen is no judge. It always gets better as the strength goes down.

## Coming Up With The Solution

### Example 1: twins with heights 1 and 5

Two equal rows, mean 3, so the centred heights are -2 and 2. With strength 1 the table is [[2, 1], [1, 2]] and its inverse has 2/3 on the diagonal. α is -2 and 2. The left-out residuals are -2 / (2/3) = -3 and 3. Directly: the twin forecasts 2 / 2 = 1 above the mean, and -2 - 1 = -3.

**Why this example?** The short way and the long way can both be done by hand and agree.

### Brute force

Solve a new system for every row and strength. With 500 rows and 20 strengths that is 10,000 systems of size 499.

### Optimal

Put the left-out forecast in place of the height of row i. The full solution is then the left-out one with α_i = 0. The change in height is the residual, and it changes α_i by G_ii times itself. So the residual is α_i / G_ii. With K = V W Vᵀ, both α and the diagonal of G need only 1 / (w + λ), so each strength costs n² steps.

## Writing The Solution

Read the input, call `forecast_heights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3 + g n^2 + q n) and the extra space is O(n^2 + q n).

Common mistake: Reading 1 / (1 + λ) as the diagonal of the inverse. That holds only when all rows are far apart.

**One decomposition answers what would happen without each row, for every strength.**
