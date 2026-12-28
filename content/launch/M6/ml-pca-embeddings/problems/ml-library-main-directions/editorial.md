## Problem

**Find the k directions at right angles along which the readers vary most, with their variances and a fixed sign.**

```text
Input   Output
1       50.000000 12.500000
5 2 2   0.600000 0.800000
0 0     0.800000 -0.600000
12 16
10 5
2 11
6 8
```

Seen from the average reader (6, 8), four readers sit at 10 and -10 along (0.6, 0.8), and at 5 and -5 along (0.8, -0.6). This gives 50 and 12.5.

## Understand The Problem

- Each direction is a row of the answer and has length 1.
- The variances come largest first.
- The sign rule looks at the largest absolute value, not at the first entry.

> **Note:** Two programs can both be right and print opposite signs. A fixed rule makes the results comparable from one year to the next.

## Coming Up With The Solution

### Example 1: three readers on a line

Loans (1, 1), (2, 3), (3, 5). The average is (2, 3) and the centred rows are (-1, -2), (0, 0), (1, 2). The covariance table is 1, 2 over 2, 4. The direction (1, 2) divided by 2.236 is (0.447, 0.894), and its variance is 5.

**Why this example?** All the variance, 1 + 4 = 5, lies on one direction, because the three readers stand on one line.

### Brute force

Build the covariance with loops over readers and pairs of shelves, then turn pairs of axes until the table is diagonal. With 200 shelves and 500 readers the first part alone is 20 million products in plain Python.

### Optimal

The variance along w is w times S times w, where S is the covariance table. Its largest value over all lengths of 1 is the largest eigenvalue, reached at its eigenvector; the next ones follow at right angles. `eigh` is made for symmetric tables. Turn its rising order round, take columns, and flip a direction when its leading entry is negative.

## Writing The Solution

Read the input, call `main_directions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2 + d^3) and the extra space is O(n d + d^2).

Common mistake: Reading `vectors[0]` as the first eigenvector. That is a row; the eigenvector is the column `vectors[:, 0]`, and it belongs to the smallest eigenvalue.

**The covariance table knows the variance along every direction; its eigenvectors are the extreme ones.**
