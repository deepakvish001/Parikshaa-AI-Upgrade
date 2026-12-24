## Problem

**Choose one of three stays in every town so that the cost fits the budget and comfort is largest.**

```text
Input          Output
2 10           15
2 3 5 8 8 9
3 4 4 5 7 12
```

Spending 2 and then 7 gives comfort 15, more than any other pair that fits in 10.

## Understand The Problem

- Each town line is three pairs of cost and comfort.
- Every town needs a stay; none can be skipped.
- -1 means the budget is too small for any full plan.

> **Note:** State: towns done and money spent. Transition: one of three stays. Base case: no towns, nothing spent, comfort 0.

## Coming Up With The Solution

### Example 1: two towns with a small budget

Budget 6. Town 1 offers (2, 4) and (4, 7). Town 2 offers (2, 3) and (4, 9). The plans that fit are (2, 4) + (2, 3) = 7, (2, 4) + (4, 9) = 13 and (4, 7) + (2, 3) = 10.

**Why this example?** The best plan saves money in the first town to spend it in the second.

### Brute force

Recurse over the towns with three choices each. For 100 towns that is 3 to the power 100 plans.

### Optimal

Two plans that have spent the same amount after the same towns have the same future, so keep only the better one. That gives a table of size B + 1. For each town, fill a new table from the old one with all three stays. Amounts that cannot be reached hold -1 and are never extended.

## Writing The Solution

Read the input, call `bestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:yatra-one-stay-each-town-run]]

The time complexity is O(n · B) and the extra space is O(B).

Common mistake: using 0 for unreachable amounts, or copying the old table, which lets a town be skipped.

**Exactly one from each group means a fresh table for each group.**
