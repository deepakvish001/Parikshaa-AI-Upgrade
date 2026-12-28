## Problem

**Give every delivery its shop's rate of returns, worked out only from the other folds.**

```text
Input         Output
1             0.666667 0.666667 0.555556 0.833333 0.166667 0.666667
6 1
1 1 1 2 2 5
1 0 1 0 1 0
0 0 1 1 0 1
```

The two rows of shop 1 in fold 0 see just one other row of that shop, a return, pulled by the share 1/3 to 0.666667.

## Understand The Problem

- Two rows of the same shop can get different rates, because their folds differ.
- The share $\mu$ also changes from fold to fold; it must not hold the own fold either.
- An unseen shop needs a rule only when `m` is 0; otherwise the formula gives $\mu$ by itself.

> **Note:** Think of a shop with a single delivery. A rate that counts itself is exactly the answer, and the model would learn to trust it.

## Coming Up With The Solution

### Example 1: one shop in two folds

The shop has 1 return in 4 rows in fold 0 and 3 in 6 rows in fold 1. For a row of fold 0, with $\mu = 0.2$ and `m` = 4: (3 + 0.8) / (6 + 4) = 0.38. Counting everything would give 4 / 10 = 0.4 before any pull.

**Why this example?** The own fold is gone from the numerator and from the denominator.

### Brute force

Walk over all rows for each row. With 50,000 rows that is 2.5 billion steps.

### Optimal

Give the shops small numbers with `np.unique`, then count rows and returns for each pair of shop and fold with `np.bincount`. A shop's total minus the cell is everything outside the fold. The column sums give $\mu$ in the same way. Work out one rate for each cell and look it up for all rows.

## Writing The Solution

Read the input, call `fold_rates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + shops · folds) and the extra space is O(n + shops · folds).

Common mistake: Leaving out the own fold for the shop, but taking $\mu$ from all rows. The answers of the fold then come back through the pull.

**Total minus own part is a fast way to be fair.**
