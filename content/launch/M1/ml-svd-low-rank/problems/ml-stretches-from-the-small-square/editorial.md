## Problem

**Find how much a table can stretch an arrow of length 1, first in the best direction, then in the best one at a right angle, and so on.**

```text
Input   Output
2       3.000000 1.000000
2 3     2.449490 0.000000
1 2 0
0 2 1
3 2
1 1
1 1
1 1
```

In case 1 the small square is `[[5, 4], [4, 5]]`. Its eigenvalues are 9 and 1, so the stretches are 3 and 1.

## Understand The Problem

- These numbers are called the singular values of the table.
- There are $\min(m, n)$ of them, zeros included.
- Their squares add up to the sum of the squares of all numbers in the table, a good quick check.

> **Note:** Squaring the table costs digits. A stretch below about $10^{-8}$ of the first is lost in the noise. That is why the statement has a limit, and why libraries work on `A` itself.

## Coming Up With The Solution

### Example 1: a 2 x 2 table

Take rows (4, 0) and (3, 5). The product of rows with rows is `[[16, 12], [12, 34]]`. Its diagonal adds up to 50 and its determinant is 544 - 144 = 400. So the eigenvalues are 40 and 10, and the stretches are 6.324555 and 3.162278.

**Why this example?** The table's own eigenvalues are 4 and 5. They are not the stretches.

### Brute force

Turn pairs of columns until all are at right angles, and read their lengths. It is exact but slow for long columns.

### Optimal

The squared length of $A x$ is $x^\top A^\top A x$. On arrows of length 1 its highest value is the largest eigenvalue of $A^\top A$. The next ones follow at right angles. If $A^\top A v = \lambda v$, then $A v$ is an eigenvector of $A A^\top$ with the same $\lambda$. So both squares share all non-zero eigenvalues, and the smaller one is enough. With 4 rows and 20000 columns it is a 4 x 4 table.

## Writing The Solution

Read the input, call `stretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n · s + s^3), where s = min(m, n) and the extra space is O(s^2).

Common mistake: Taking the root of an eigenvalue of about -0.0000001. It should be 0, but the root gives `nan`.

**Square the short side, take eigenvalues, take roots.**
