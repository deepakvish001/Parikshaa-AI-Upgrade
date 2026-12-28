## Problem

**Turn a table of partial memberships into the weight, mean and covariance of every group.**

```text
Input        Output
1            0.500000 0.666667
3 1 2 0.50   1.388889
0.00         0.500000 7.333333
2.00         14.722222
10.00
1.00 0.00
0.50 0.50
0.00 1.00
```

The middle shopper counts half in each group, so both groups have size 1.5 and equal weight; the means are 0.666667 and 7.333333.

## Understand The Problem

- The weights add up to 1 because every shopper is given away completely.
- Mean and covariance are divided by the group's size, never by `n`.
- The covariance uses the new mean, the one just worked out.

> **Note:** The floor is a guard. A group that holds one point, or points on a line, has a covariance that cannot be inverted, and the next round of a mixture fit would divide by zero.

## Coming Up With The Solution

### Example 1: a small tilted group

Points (0, 0) and (4, 2) with shares 0.75 and 0.25. The size is 1, the mean (1, 0.5). The gaps are (-1, -0.5) and (3, 1.5). Variance of the first number: 0.75 · 1 + 0.25 · 9 = 3. The covariance cell: 0.75 · 0.5 + 0.25 · 4.5 = 1.5. The second variance is 0.75. A floor of 0.1 gives 3.1 and 0.85, and leaves 1.5 alone.

**Why this example?** The two points lie on one line, so without the floor the determinant is 3 · 0.75 - 1.5 · 1.5 = 0.

### Brute force

Loop over groups, shoppers and both sides of the matrix. With 2500 shoppers, 10 groups and 30 numbers that is over 22 million products in plain Python, several seconds.

### Optimal

The transposed shares times `x` give all weighted sums in one product. For each group, take its mean away, scale the rows by the shares and multiply with the unscaled rows: that product is the sum of all outer products. For an empty group put shares of 1 in place of the zeros, and keep the weight at 0.

## Writing The Solution

Read the input, call `refit_groups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k d^2) and the extra space is O(n d + k d^2).

Common mistake: Scaling the rows on both sides of the product. Then each share is used twice, as a square.

**Every sum carries the share, and every division uses the group's own size.**
