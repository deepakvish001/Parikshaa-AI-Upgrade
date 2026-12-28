## Problem

**Name the shape of the frame from the smallest and the largest work of a push of length 1.**

```text
Input   Output
3       bowl
2       valley
2 1     saddle
1 2
2
1 3
1 4
2
1 4
2 1
```

In case 2 the shared table is 1, 2 and 2, 4. Its work is the square of (first + 2 times second), so it is never negative and it is 0 for the push (2, -1).

## Understand The Problem

- `bowl` needs work for every push; `valley` has a push that is free.
- The diagonal tells only what happens when one joint moves alone.
- A longer push only scales the work by a positive number, so length 1 is enough.

> **Note:** The usual names are positive definite, positive semidefinite, negative definite, negative semidefinite and indefinite.

## Coming Up With The Solution

### Example 1: a table of two joints

Rows 3, 0 and 4, 0. Shared: 3, 2 and 2, 0. The middle is 1.5 and the wave is 2.5, so low is -1 and high is 4: a saddle. The diagonal 3, 0 alone would say valley.

**Why this example?** It shows why the numbers off the diagonal cannot be left out.

### Brute force

Work out the determinant of every group of joints with exact fractions. For 200 joints there are far too many groups.

### Optimal

Replace the table by the mean of itself and its transpose; the work stays the same. For such a symmetric table, high and low are the largest and smallest eigenvalue, and `eigvalsh` returns them in rising order. Compare each with the tolerance and pick the word.

## Writing The Solution

Read the input, call `shape_of`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Giving `M` straight to `eigvalsh`. It reads one half of the table and trusts that the other half is the same, without any warning.

**Share the table equally first, then two signs name the shape.**
