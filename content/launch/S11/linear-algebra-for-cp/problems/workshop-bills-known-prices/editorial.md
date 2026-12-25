## Problem

**After every bill, count the prices that are already fixed, or report that the bill is rejected.**

```text
Input    Output
2 3      0 2 -1
1 1 10
1 2 14
2 3 30
```

After the first bill only the sum of two prices is known. The second bill gives prices 6 and 4. The third would need 24 to equal 30, so it gets -1.

## Understand The Problem

- A bill is a linear equation modulo the prime 10007.
- Rejected bills change nothing.
- Known means fixed in every solution, not only that a bill mentions it alone.

> **Note:** All arithmetic is modulo 10007, so division is multiplication by an inverse.

## Coming Up With The Solution

### Example 1: a pair that becomes clear

Take the bills `x + y = 7` and then `x + 2y = 10`. After the first one nothing is known. Subtracting gives `y = 3`, and clearing y from the first row gives `x = 4`. Now both are known.

**Why this example?** The first row only tells us x when the new pivot is also removed from it.

### Brute force

After each bill solve everything again and test each price. That repeats almost all the work.

### Optimal

Keep the accepted bills in reduced row echelon form: every pivot column is zero in all other rows. Reduce a new bill by the rows. If no coefficient is left, the total decides: zero means nothing new, otherwise reject. Else scale the row, clear its pivot from all other rows and add it. A price is fixed exactly when its row holds only its pivot, because any other non-zero column is free to vary and moves that price.

## Writing The Solution

Read the input, call `knownPrices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:workshop-bills-known-prices-run]]

The time complexity is O(m · n^2) and the extra space is O(n^2).

Common mistake: keeping only the triangle shape. Then a row still holds columns that are pivots of later rows, and the count is too small.

**In the fully reduced form, a fixed variable is visible as a row with one coefficient.**
