## Problem

**Split the calls by the signs of the second eigenvector of a rescaled similarity matrix, and report the eigenvalue and the price of the split.**

```text
Input      Output
1          0.212684 0.230335
4 1 1.00   0 0 1 1
0.00
1.00
3.00
4.00
```

The weak link between 1 and 3 is where the sign changes, so the first two calls and the last two part.

## Understand The Problem

- A small `width` makes only very near calls similar.
- $\lambda$ is never larger than the price of any split: it is a lower bound.
- The solver may return $v$ or $-v$, so the labels are fixed by call 0.

> **Note:** Finding the cheapest split exactly is a hard search over all groupings. The eigenvector solves the same problem when entries may be any real numbers; the signs turn that answer back into groups.

## Coming Up With The Solution

### Example 1: two calls

One link of similarity w gives both totals w. After dividing, the matrix has 1 on the diagonal and -1 beside it. The vector (1, 1) gives 0 and (1, -1) gives 2. The signs differ, so each call is its own group with price w/w + w/w = 2.

**Why this example?** Everything can be seen without a solver.

### Brute force

Rotate pairs of coordinates until the matrix is diagonal, in plain loops. For 400 calls one sweep alone takes tens of millions of steps.

### Optimal

Take all squared distances in one step, set the diagonal to 0 and add up the rows. Divide by the square roots of both totals, call the solver for symmetric matrices and use its second column. Compare signs with entry 0. The cut is one block of the similarity table.

## Writing The Solution

Read the input, call `split_calls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 d + n^3) and the extra space is O(n^2 d).

Common mistake: Reading a row where the solver stores eigenvectors in columns. The result still looks like a split.

**Weak links show themselves where the second eigenvector crosses zero.**
