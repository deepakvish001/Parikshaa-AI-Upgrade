## Problem

**Accept orders in queue order with strictly rising heat so that the total of bricks is largest.**

```text
Input     Output
4         11
3 5 8 4
2 2 1 9
```

Three orders 3, 5, 8 carry 2 + 2 + 1 = 5 bricks. The two orders of heat 3 and 4 carry 11, so fewer orders are better here.

## Understand The Problem

- `h[i]` is the heat and `b[i]` the bricks of order `i`.
- Accepted orders keep the queue order.
- The score is the sum of bricks, not the number of orders.

> **Note:** The total can pass 32 bits, so use a 64 bit type.

## Coming Up With The Solution

### Example 1: a big order in the middle

Heats 2, 6, 4, 7 with bricks 1, 2, 10, 3. Best totals ending at each are 1, 3, 11, 14. The answer is 14.

**Why this example?** The order with heat 6 and the one with heat 4 cannot both come, and the bigger one must be chosen.

### Brute force

Try every set of orders and check that heat rises. With 2000 orders there are far too many sets.

### Optimal

Think of each order as the last accepted one. Before it comes the best chain among earlier orders with lower heat. Add its own bricks to that. Keep the largest of all these totals. The two loops do about 2 million checks.

## Writing The Solution

Read the input, call `mostBricks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heaviest-brick-run-with-rising-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: finding the longest chain and adding its bricks. A short chain with big orders can be better.

**The same table works for any score that adds up along a chain.**
