## Problem

**Repair a loss report so that each guess is compared with the price of its own market only.**

```text
Input      Output
1          0.00000000 0.00000000
3 1 10
1
2
3
2
12 14 16
```

The three guesses are exactly the three prices, so both the loss and the worst miss are 0.

## Understand The Problem

- `x @ w` with `w` of shape `(k, 1)` is a column of shape `(n, 1)`.
- `truth` is flat, with shape `(n,)`.
- The function must build exactly `n` misses, one for each market.

> **Note:** No error appears, because NumPy stretches both arrays to `(n, n)`. A mean over that table still gives one harmless looking number.

## Coming Up With The Solution

### Example 1: two shops

Guesses 10 and 20, prices 10 and 20. The table of all differences is 0, -10, 10, 0. Its mean square is 200 / 4 = 50, though every guess is right. With flat arrays the differences are 0 and 0.

**Why this example?** With two rows you can write down the whole table and see the two pairs that should not be there.

### Brute force

Loop over the markets and compare each guess with its own price. It is right, and slow only because Python runs the loop.

### Optimal

Flatten the guesses with `reshape(-1)`, or turn the truth into a column. Then the subtraction goes row by row and the mean divides by `n`, not by `n` times `n`.

## Writing The Solution

Read the input, call `price_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n).

Common mistake: Repairing the loss line only. The worst miss is read from the same difference, so the difference itself must be repaired.

**Before you trust a loss, print the shape of the difference.**
