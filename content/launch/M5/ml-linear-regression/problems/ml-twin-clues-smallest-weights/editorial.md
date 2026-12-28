## Problem

**Find the rank of a table, its shortest best weights, and which weights are certain.**

```text
Input      Output
1          2
3 3        5.000000000 5.000000000 3.000000000
1 1 0 10   0 0 1
1 1 1 13
2 2 0 20
```

The equal columns share a sum of 10, and 5 with 5 is shorter than any other split. The third column alone explains the extra 3 in row 2.

## Understand The Problem

- Two best vectors always give the same predictions, only the weights differ.
- Twins get equal weights in the shortest vector.
- A large weight on a repeated column says nothing about its importance.

> **Note:** A computer hardly ever finds an exact zero among the singular values. For repeated columns it finds dust near 0.0000000000001, so a limit is needed.

## Coming Up With The Solution

### Example 1: a column and its double

Column 2 is twice column 1 and the best weight on column 1 alone is 5. All pairs with w1 + 2 * w2 = 5 are best. The pair (5, 0) has length 5, the pair (1, 2) has length 2.24, and that is the shortest, because (1, 2) points straight along the row of numbers (1, 2).

**Why this example?** It shows that the shortest choice gives more weight to the longer column.

### Brute force

Reduce the equations by hand with exact fractions. For 60 columns the fractions grow to hundreds of digits and the work becomes slow.

### Optimal

Take the thin SVD. Count the singular values above the limit: that is the rank. Turn `y` into the kept directions of `U`, divide by the kept values and turn back with `V`. For the marks add the squares in each row of the kept part of `V`; a sum of 1 means that the weight cannot move.

## Writing The Solution

Read the input, call `smallest_weights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d * min(n, d)) and the extra space is O(n * d).

Common mistake: Dividing by every singular value that is not exactly zero. One piece of dust under the line turns into weights of a billion.

**Divide only by what is truly there, and trust only the weights that cannot move.**
