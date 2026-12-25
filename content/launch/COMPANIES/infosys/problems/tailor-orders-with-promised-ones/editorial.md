## Problem

**Accept the most orders on time, keeping every promised one, and then spend the least time.**

```text
Input    Output
4        3 7
4 5 0
2 6 0
3 9 1
2 10 0
```

The deadlines are already in order. Orders 1, 2 and 3 end at minutes 4, 6 and 9, all on time. Order 4 ends at 11, past its deadline 10, so the longest order that is not promised, the 4-minute one, is dropped. Three orders remain, with 7 minutes of work.

## Understand The Problem

- Deadlines are counted from minute 0, not from when an order starts.
- A promised order can be long, and then several free orders must go.
- The second number is the total stitching time of what you accept.

> **Note:** For a fixed set of orders, stitching by earliest deadline is the best order. So only the choice of the set matters.

## Coming Up With The Solution

### Example 1: one big promised order

Take free orders of 3, 3 and 3 minutes with deadline 10 and a promised order of 9 minutes with deadline 11. The time becomes 18 at the last one. Remove 3: time 15. Remove 3: 12. Remove 3: 9. Only the promised order stays.

**Why this example?** One removal is not enough here, so it shows why the removal must repeat while you are late.

### Brute force

Try every set that holds all promised orders. That is 2^n sets, hopeless beyond about 20 orders.

### Optimal

Go by deadline and take each order. If the total time passes the current deadline, remove the longest order that is not promised, from a max-heap, and repeat while still late. Removing the longest keeps the count highest and leaves the most room for later orders. If no free order is left, the promised ones cannot be done.

## Writing The Solution

Read the input, call `planOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-orders-with-promised-on-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Refusing the new order when it does not fit. An older, longer order was often the better one to refuse.

**Take first, then regret the longest.**
