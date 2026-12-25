## Problem

**For every order, find the lowest price at which some best plan still carries it.**

```text
Input   Output
5       50 30 10 0 40
1 30
1 50
2 40
3 20
2 10
```

The best plan carries 50, 40 and 20. The refused 30 must reach 50, the refused 10 must reach 40. The chosen 50 is safe down to 30, the chosen 40 down to 10, and the chosen 20 down to 0.

## Understand The Problem

- Only one price changes at a time.
- A tie is enough: one best plan must carry the order.
- A day is **full** when the chosen orders due by day `t` number exactly `t`.

> **Note:** Deadlines above `n` act like `n`, because `n` orders never need more than `n` days.

## Coming Up With The Solution

### Example 1: the full day is later than the deadline

Take the orders (3, 9), (3, 8), (3, 6), (1, 5). The best plan carries 9, 8 and 6, and refuses 5. Days 1 and 2 are not full: no chosen order is due by them. Day 3 is full. So the refused order can go on day 1 when any of the three leaves. It needs 6, the cheapest. Each chosen order needs 5.

**Why this example?** The refused order is due on day 1, yet it competes with orders due on day 3.

### Brute force

For every order, build a best plan without it and one with it forced in. That is n plans, about n² log n steps, far too slow for 50000 orders.

### Optimal

Take orders from dear to cheap, each on the latest free day. Force in a refused order `i`: some day at or after `d_i` breaks, and the first full day `t` breaks first. Removing any chosen order due by `t` repairs it, and removing a later one does not. So its answer is the cheapest chosen order due by `t`, a prefix minimum. The same exchange read backwards answers a chosen order `j`: the dearest refused order whose first full day is `d_j` or later, a suffix maximum.

## Writing The Solution

Read the input, call `lowestPrices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mango-order-lowest-winning-pri-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: comparing a refused order only with orders due by its own last day.

**In a matroid, one new item throws out one item of one circuit; find that circuit once.**
