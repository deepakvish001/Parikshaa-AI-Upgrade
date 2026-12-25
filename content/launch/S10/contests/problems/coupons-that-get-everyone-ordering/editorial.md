## Problem

**Choose the cheapest set of coupons on a tree of friends so that the orders reach everyone.**

```text
Input      Output
4          7
2 1 1 1
10 3 4 5
1 2
1 3
1 4
```

Resident 1 waits for two friends. The leaves wait for one, so they follow him for free. Coupons for the leaves 2 and 3 cost 7 and start everything.

## Understand The Problem

- `t[i]` is how many friends must order before resident `i` orders by himself.
- A coupon never depends on friends; it only costs `c[i]`.
- Friendships have no cycle, so they form a tree.

> **Note:** Two friends can never wait for each other and both order. Someone has to order first, so every friendship has a direction in time.

## Coming Up With The Solution

### Example 1: a middle man between two ends

Take a line 1, 2, 3 with needs 1, 2, 1 and costs 6, 20, 5. Resident 2 without a coupon needs both ends first, which costs 11. A coupon for resident 2 costs 20 and then both ends follow. So the answer is 11.

**Why this example?** The ends could follow resident 2 for free, yet it is cheaper to start from them.

### Brute force

Try all sets of coupons and let the orders spread. With 40000 residents there are far too many sets.

### Optimal

Root the tree. For resident `v` compute `alone`, the cost of its subtree if the parent orders after `v`, and `helped`, the cost if the parent ordered before. A child that orders before `v` costs its `alone`; a child that orders after `v` costs its `helped`. With a coupon, `v` pays `c[v]` and every child is `helped`. Without one, it needs `t[v]` early friends, one fewer if the parent helps. Make all children `helped`, then add the smallest needed values of `alone - helped`. Sorting these gives O(n log n). The answer is `alone` of the root.

## Writing The Solution

Read the input, call `cheapestCoupons`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coupons-that-get-everyone-orde-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting the parent and a child as helping each other. Only the one who orders first can help the other.

**When friends wait for each other, decide who goes first on every edge.**
