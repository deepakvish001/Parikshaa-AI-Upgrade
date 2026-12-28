## Problem

**Fit a falling power law with a floor to weighted losses, choosing the exponent from a list.**

```text
Input                  Output
1                      0.500000000 1.000000000 2.000000000 0.000000000
3 2 16
1 4 16
5.0000 3.0000 2.0000
1 1 1
0.50 1.00
```

With b = 0.5 the three points lie on one line in $u$, with floor 1 and factor 4. At size 16 the law gives back the measured 2.

## Understand The Problem

- The floor is what stays when the size has no limit.
- A size trained 20 times pulls the law 20 times as hard as one trained once.
- The flat law belongs to every exponent, so it is reported with $b = 0$.

> **Note:** The floor is a guess about sizes nobody has trained. Points in a narrow range of sizes fit many floors almost equally well.

## Coming Up With The Solution

### Example 1: a floor below zero

Take u = 1, 0.5, 0.25 with losses 6, 2, 1 and equal weights. The means are 0.5833 and 3. The products add up to 2 and the squares to 0.2917, so a = 6.857 and c = -1. That is not allowed. With c = 0, a = 7.25 / 1.3125 = 5.524.

**Why this example?** Keeping a = 6.857 with c = 0 would miss the first point by 0.857; the new factor shares the error better.

### Brute force

Try many pairs of floor and factor for every exponent. Even a coarse table of 1000 by 1000 pairs costs a million times the work of a formula.

### Optimal

For one exponent $E$ is a bowl over $(c, a)$, and weighted means give its lowest point. If that point has $c < 0$, the best allowed point is on the edge $c = 0$, where $a = \sum w u y / \sum w u^2$. If it has $a \le 0$, the best is the flat weighted mean. Sizes divided by the smallest one keep $u$ between 0 and 1. Matrix products do this for all exponents at once.

## Writing The Solution

Read the input, call `find_the_floor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · q) and the extra space is O(n · q).

Common mistake: Cutting the floor to 0 without solving for the factor again.

**Scan the one hard number, and let a formula find the easy ones.**
