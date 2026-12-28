## Problem

**Give each row its squared distance from the mean of the others, measured in the covariance of the others plus a ridge.**

```text
Input   Output
1       0.937984
4 1 0   0.314103
1       0.052632
2       49.000000
3
9
```

Without itself the row 9 sees only 1, 2, 3 and scores 49. Counted in, the variance would be 12.92 and the score only 2.13.

## Understand The Problem

- The other rows are $n - 1$, so their covariance divides by $n - 2$.
- The ridge joins after the division and keeps a flat column from breaking the inverse.
- Columns that move together are measured together.

> **Note:** With itself counted and no ridge, a score can never pass $(n-1)^2/n$, however wild the row is. That is why the others must judge.

## Coming Up With The Solution

### Example 1: three boxes, one number

Readings 0, 0, 6, ridge 1. The mean is 2, and for the last row $z = 4$. The sum of squares is 4 + 4 + 16 = 24, plus $(n-2) \cdot 1$ = 25. So $h$ = 16/25 = 0.64, $c$ = 1.5, and the score is 2.25 · 1 · 0.64 / (1 − 0.96) = 36. Directly: mean 0, variance 0 plus 1, 6 squared: 36.

**Why this example?** Both ways can be checked by hand.

### Brute force

Build a new covariance for each row. With 30,000 rows and 6 columns that is over 30 billion products.

### Optimal

With $z_i$ the distance from the full mean, $x_i - \mu_i = c\,z_i$. The sum of products of the others is the full one minus $c\,z_i z_i^\top$. For such a change the inverse is known: $h_i$ becomes $h_i / (1 - c \cdot h_i)$. So solve once for all rows and get $s_i = c^2 (n-2) \cdot h_i / (1 - c \cdot h_i)$.

## Writing The Solution

Read the input, call `odd_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2 + d^3) and the extra space is O(n d).

Common mistake: Adding the bare ridge to the sum of products. That sum is divided by $n - 2$ later, and the ridge with it.

**Fit once with everybody, then take each row's own part out by formula.**
