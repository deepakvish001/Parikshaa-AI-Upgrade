## Problem

**Repair a table over sets of rows that gives the exact mean and variance of a model over every order of its rows.**

```text
Input         Output
1             1.00000000 1.62666667 0.08675556
3 1 0 0.1 1
0 0 0
0 0 10
```

The bias ends at 2, 1.6 or 1.28, each in two of six orders. Their variance is 0.08675556.

## Understand The Problem

- One entry stands for all orders of one set, not for one order.
- Each row of the set is the last one equally often.
- The variance is of the guess at `q`, so slope and bias count together.

> **Note:** This spread is real in training too: it is why two seeds of one recipe give two models.

## Coming Up With The Solution

### Example 1: three rows, one number

In sample 1 take the set of the row 10 and one other row. Its two orders end at 2 and 1.6: the mean is 1.8 and the mean square 3.28. The square of the mean is 3.24. The missing 0.04 is lost for good if only 1.8 is kept.

**Why this example?** It is the smallest set whose orders disagree.

### Brute force

Train once per order. For 16 rows that is about 21 million million runs.

### Optimal

The last row of a set is each of its rows equally often, and before it came the others in any order. So every mean over orders is an average over the last row. This works for the weights since a step is linear in them. It works for the products too, if the products themselves are carried along: `M @ square @ M.T`. At the end take the squared mean off.

## Writing The Solution

Read the input, call `order_stats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(2^n · n) and the extra space is O(2^n).

Common mistake: Squaring a mean on the way. A mean has already forgotten how far apart its orders were.

**To know a spread at the end, carry the squares from the start.**
