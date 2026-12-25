## Problem

**Count the placements in which exactly r old pots are on their own stands.**

```text
Input   Output
3 2 0   3
```

No old pot may go home, so r = 0. All orders are 3! = 6. Remove 2 · 2! = 4 orders with a chosen old pot at home, and add back 1! = 1 order where both are home: 6 - 4 + 1 = 3.

## Understand The Problem

- Only an old pot can be "at home".
- A new pot may stand anywhere.
- The answer is taken modulo 1000000007.

> **Note:** If r = m, every old pot is at home and the new pots are free.

## Coming Up With The Solution

### Example 1: three old pots and no new one

Take n = 3, m = 3, r = 1. Choose the pot that goes home: 3 ways. The other two pots must both miss their own stand, and there is 2! - 2 · 1! + 0! = 1 way. So the answer is 3.

**Why this example?** Without new pots this is the classic case where nothing returns, so you can check it by hand.

### Brute force

Try all n! orders and count. Even n = 12 gives 479 million orders.

### Optimal

First pick the r old pots that are at home: C(m, r). What remains has n - r pots and stands, and old = m - r old pots that must miss. Let j chosen old pots be forced home: there are C(old, j) choices and (n - r - j)! orders. Inclusion-exclusion adds these with signs +, -, +. Factorials and inverse factorials up to n give each term in constant time.

## Writing The Solution

Read the input, call `countPlacements`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:old-pots-back-on-stands-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: running the sum over m pots and n stands after r pots are already placed. Both must shrink by r.

**Exactly r fixed means choose them first, then forbid the rest.**
