## Problem

**Every friend takes a half or a full plate, with at most k full plates; find the smallest bill of at least t.**

```text
Input    Output
3 1 20   20
4 9
5 7
6 15
```

Only one friend may take a full plate. Giving it to the first friend makes exactly 20, so no bill can be better.

## Understand The Problem

- Every friend must order one plate, half or full.
- k limits only the full plates, and using fewer is fine.
- The bill may be larger than t; we want the smallest such bill.

> **Note:** Taking the biggest price jumps first fails, because the goal is to land just above t, not to reach it fast.

## Coming Up With The Solution

### Example 1: a small jump beats a big one

Two friends with prices 3 or 10 and 3 or 5, `k = 1`, `t = 8`. Upgrading the first gives 13. Upgrading the second gives 8, which is better.

**Why this example?** It shows that the exact set of possible bills matters.

### Brute force

Try half and full for every friend. That is 2^100 orders.

### Optimal

No bill is larger than 100000. For every bill keep `fewest`, the smallest number of full plates that makes it. Add friends one at a time. A new bill `s` comes from `s - h` with the same count, or from `s - f` with one more. Walk the bills from large to small so that the values still belong to the friends before. Each friend must order, so the new value replaces the old one. At the end take the first bill from t whose count is at most k.

## Writing The Solution

Read the input, call `smallestBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-half-full-plates-free-run]]

The time complexity is O(n · S), S is the sum of the full prices and the extra space is O(S).

Common mistake: keeping the old value when neither choice leads to s, as if a friend ordered nothing.

**For two choices per person, track which sums are possible and the cheapest extra fact for each.**
