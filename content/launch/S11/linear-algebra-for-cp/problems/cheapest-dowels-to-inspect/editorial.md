## Problem

**Choose the cheapest dowels to cut so that every dowel is known.**

```text
Input   Output
3 2     1 2
5 9 2
110
011
```

The two checks give the parity of dowels 1, 2 and of dowels 2, 3. One seen dowel fixes its neighbours, so the cheapest one, price 2, is enough.

## Understand The Problem

- A check is a row of 0 and 1; combining checks is XOR, because only odd or even matters.
- Cutting dowel `i` adds the row that has a single 1 at `i`.
- Every dowel is known exactly when the rows have rank `n`.

> **Note:** The real results of the checks never change which rows are independent.

## Coming Up With The Solution

### Example 1: a ring of three checks

Let the checks be dowels 1,2 then 2,3 then 1,3 with prices 8, 6, 5. The third check is the XOR of the first two, so the rank is 2 and one cut is still needed. Cut dowel 3 for 5.

**Why this example?** With ordinary addition the three checks look independent. With odd or even they are not.

### Brute force

Try all `2^n` sets of dowels and test the rank of each. With 800 dowels this is impossible.

### Optimal

Build a XOR basis of the checks. The missing number of rows is `n - rank`. Which dowels can fill the gap is the question of completing a basis, and for that a greedy is exact: offer the dowels from cheapest to dearest and keep one when its row does not reduce to zero. Each row is a bit set, so a reduction takes about `n · n / 64` steps.

## Writing The Solution

Read the input, call `cheapestInspection`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-dowels-to-inspect-run]]

The time complexity is O((n + m) · n · n / 64) and the extra space is O(n^2 / 64).

Common mistake: eliminating in the given column order and cutting the columns without a pivot. Those columns depend on the order, not on the prices.

**To finish a basis at the least cost, try the cheapest vectors first.**
