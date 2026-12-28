## Problem

**For each offer of weights give its cost and the best lower bound that a multiple of its leftover can prove.**

```text
Input     Output
1         3.000000000 2.500000000 0.500000000
2 2 3 1   2.750000000 2.750000000 0.000000000
2 0       15.000000000 1.388888889 13.611111111
0 1
4 2
1 0
1.5 0
5 0
```

Offer 2 has the same cost and bound, 2.75. No weights in the world can cost less than 2.75, so this offer is the best.

## Understand The Problem

- The limit is `n · lam`, and it is about the size of a product, whatever its sign.
- The bound may be below the best cost: a large gap does not prove that the weights are bad.
- With nothing left over the only multiple is 0, and its bound is 0.

> **Note:** Why the fact holds: `C(w') - B(u)` equals `‖y - Xw' - u‖² / (2n)` plus the sum of `lam·|w'_j| - w'_j (x_j · u) / n`. The first part is a square, and each term of the sum is at least 0 when `u` is allowed.

## Coming Up With The Solution

### Example 1: one row

X = 1, y = 3, price 1, w = 1. The leftover is 2 and the cost 2 + 1 = 3. The product is 2 and the limit 1, so c is at most 0.5. The top is at 6 / 4 = 1.5, so c = 0.5 and u = 1. The bound is 3 - 0.5 = 2.5. The best weight is 2, with cost 0.5 + 2 = 2.5.

**Why this example?** It shows a bound that is exactly the best cost, although the offer is not the best.

### Brute force

Try each multiple at which some column reaches its limit and test it against all columns. With 500 columns this is 1,000 tries of 500 checks for each offer.

### Optimal

`B(c·r)` is `(c · (r·y) - c² · (r·r) / 2) / n`, a parabola with its top at `(r·y) / (r·r)`. Allowed are all `c` up to `n·lam / max|x_j · r|` in size. A parabola that opens downwards is best at the allowed point nearest to its top, so clip the top to the interval. Two matrix products do it for all offers.

## Writing The Solution

Read the input, call `certify`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n · d) and the extra space is O(m (n + d)).

Common mistake: Only ever shrinking the leftover, with `c` at most 1. For weights that are too large the best `c` is negative, and for small leftovers it can be above 1.

**You need not know the best answer to know how near it is.**
