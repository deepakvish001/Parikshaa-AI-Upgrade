## Problem

**Choose orders for one stove and at most one for the tiffin box, to collect the most money.**

```text
Input    Output
4 5      18
8 2 2
9 1 3
10 1 4
1 5 1
```

In sample 1 the tiffin takes the 10 rupee order, and the two orders cooked at minutes 2 and 5 add 4 and 4.

## Understand The Problem

- `f` is the minute the order is ready, counted from 0, not its own cooking time.
- A dropped order costs nothing.
- The tiffin order uses no stove minute and loses nothing.

> **Note:** The knapsack alone is not enough, because the money depends on when each order is cooked.

## Coming Up With The Solution

### Example 1: two orders on the stove

Order X takes 4 minutes and loses 1 a minute; order Y takes 1 minute and loses 3. X first loses 4 + 15 = 19. Y first loses 3 + 5 = 8. Y has the smaller t / d, 1/3 against 4.

**Why this example?** It is the swap that fixes the cooking order.

### Brute force

Try each order for the tiffin and each set of cooked orders, about 2^500 sets at the real limits.

### Optimal

Swap two neighbours a and b: a should be first when `t[a] * d[b] < t[b] * d[a]`. This order does not depend on the other orders, so sort all of them once. Then take the orders one by one into a table over the minute the stove becomes free: skip it, cook it for `v - d * j`, or, if the tiffin is unused, serve it for `v`. Two tables remember whether the tiffin is used.

## Writing The Solution

Read the input, call `mostMoney`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-canteen-cooling-orders-o-run]]

The time complexity is O(n log n + n · T) and the extra space is O(T).

Common mistake: putting the richest order in the tiffin first. The best tiffin order is often one that is bad to cook: long or fast losing.

**When profit depends on finishing time, find the order by a swap, then choose with a knapsack.**
