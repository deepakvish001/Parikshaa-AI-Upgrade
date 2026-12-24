## Problem

**Find the least fee that turns budget list `a` into list `b`.**

```text
Input             Output
4 3 50            60
100 900 300 500
110 300 500
```

Changing 100 to 110 costs 10. The day with 900 has no partner, so it is removed for 50. The total is 60.

## Understand The Problem

- A change costs the difference of the two budgets.
- Removing and inserting each cost `f`, whatever the budget is.
- Days keep their order.

> **Note:** The sum can pass the 32-bit limit, so use a 64-bit type.

## Coming Up With The Solution

### Example 1: a change that is too dear

Take `f` of 3, list `a` as 20, 50 and list `b` as 21, 90. Change 20 to 21 for 1. Changing 50 to 90 costs 40, but removing 50 and inserting 90 costs 6. The total is 7.

**Why this example?** It shows that two flat moves can beat one change.

### Brute force

At each step try change, remove and insert, and follow all of them. The number of paths grows exponentially with 1000 days in each list.

### Optimal

The state is how many days of `a` and of `b` are done. The last move is one of three, so take the cheapest: the diagonal cell plus the difference, the cell above plus `f`, or the cell to the left plus `f`. The borders are multiples of `f`. One previous row is enough.

## Writing The Solution

Read the input, call `reworkCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trip-plan-rework-least-money-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: counting every move as 1 and multiplying, which ignores the real values.

**When moves have different prices, keep the same table and put the price on each arrow.**
