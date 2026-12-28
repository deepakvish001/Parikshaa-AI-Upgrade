## Problem

**Find the size, as a log, and the shape of the season $A^k x$ for many season numbers, some of them huge.**

```text
Input        Output
1            1.609437912 1.000000000 0.000000000
2 4          2.708050201 0.333333333 1.000000000
1 2          3.806662490 0.777777778 1.000000000
3 2          1387.392973409 0.666666667 1.000000000
5 0
0 1 2 1000
```

`x` is (2, 3) plus 3 times (1, -1). In season 2 the parts are 16 times (2, 3) and 3 times (1, -1), together (35, 45).

## Understand The Problem

- The shape keeps its signs, so its largest entry can be -1.
- Season 0 is `x` itself, also along an eigenvalue 0.
- Several season numbers belong to one table: the hard work is done once.

> **Note:** This is why the strongest eigenvalue decides the long run: every other part shrinks against it.

## Coming Up With The Solution

### Example 1: two kinds of clothes

The table with rows (2, 0) and (1, 1) keeps the lines of (1, 1), times 2, and (0, 1), times 1. Start (3, 5) is 3 times the first plus 2 times the second. Season 4 is 48 times (1, 1) plus 2 times (0, 1): (48, 50).

**Why this example?** The numbers are small enough to check with four table products.

### Brute force

Multiply by the table season by season and divide by the largest size each time. It is right, but ten million seasons take minutes.

### Optimal

Solve one linear system for the amounts of the eigenvectors in `x`. Divide the eigenvalues by the largest size, take the powers for all seasons in one table and multiply back once. The log is `k` times the log of the largest size, plus the log of the largest entry left.

## Writing The Solution

Read the input, call `far_seasons`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3 + q n^2) and the extra space is O(n^2 + q n).

Common mistake: Using the eigenvectors turned over instead of solving. That is right only for a symmetric table.

**Along its eigenvectors a table is only a list of numbers, and powers of numbers are cheap.**
