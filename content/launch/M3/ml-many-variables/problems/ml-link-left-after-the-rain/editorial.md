## Problem

**For every pair of columns, find the link that is left when all the other columns are held fixed.**

```text
Input         Output
1             1.000000 0.333333 -0.333333
3 3 1.0       0.333333 1.000000 -0.333333
1.0 2.0 9.0   -0.333333 -0.333333 1.000000
2.0 4.0 8.0
3.0 6.0 7.0
```

All columns move together, so each plain link is 1 or -1. With the third column held fixed, part of what columns 1 and 2 share is already explained, and 1/3 is left.

## Understand The Problem

- The columns are scaled first, so units do not matter.
- A flat column is all zeros in $U$ and has no link to anything.
- The number $\lambda$ goes on the diagonal of the scaled matrix.

> **Note:** Holding a column fixed can also create a link, as in sample 2, where the third column is a sum.

## Coming Up With The Solution

### Example 1: rain, umbrellas, delay

Let the scaled matrix without $\lambda$ have the links 0.8 (rain, umbrellas), 0.5 (rain, delay) and 0.4 (umbrellas, delay). With the rain fixed, $B_{12} = 0.4 - 0.8 \cdot 0.5 = 0$. The plain link of 0.4 was only the rain.

**Why this example?** It is the story of the statement in three numbers.

### Brute force

Cut the blocks and solve for each pair. That is 31,125 systems with 248 unknowns each, minutes of work.

### Optimal

Sort the columns so that the pair comes first. The top left block of $K^{-1}$ is then $B^{-1}$. The inverse of a 2 by 2 matrix has $-B_{12}$ off its diagonal and swaps $B_{11}$ and $B_{22}$, all over the same determinant. So for $P = K^{-1}$ the link is $-P_{ij} / \sqrt{P_{ii} P_{jj}}$. The order of the columns does not change the entries, so one inverse serves every pair.

## Writing The Solution

Read the input, call `links_left`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2 + d^3) and the extra space is O(n d + d^2).

Common mistake: Losing the minus sign. A positive link left is a negative entry of the inverse.

**The covariance shows links with nothing held fixed, its inverse shows links with everything else held fixed.**
