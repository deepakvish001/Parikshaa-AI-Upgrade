## Problem

**Choose the orders with the most points that can all be signed by minute `T`.**

```text
Input   Output
4 8     11
4 1 5
1 4 6
3 3 4
2 6 2
```

The order with `a = 1` goes first, and the one with `b = 1` goes last. The two end at minute 6, and no three orders end by minute 8.

## Understand The Problem

- Typing must come before signing for the same order.
- The clerk and the judge may work at the same time on different orders.
- You pick both the set and the order of work.

> **Note:** The judge may sit idle while the clerk types. This idle time depends on the order.

## Coming Up With The Solution

### Example 1: two orders that fit only one way

Take `(a, b)` = (5, 2) and (2, 5) with `T = 9`. In the order (2, 5) then (5, 2), the clerk ends at 2 and 7, the judge at 7 and 9. It fits. The other way round, the judge ends at 7 and then at 12, so it does not.

**Why this example?** The same set fits or fails only because of the order.

### Brute force

Try every order of every set. For 100 orders the number of orders is far beyond any computer.

### Optimal

First fix the order for a chosen set. Swapping two neighbours shows the rule: orders with `a < b` come first, by `a` rising, and the rest follow by `b` falling. The rule does not depend on which other orders are chosen, so sort all orders once. Now decide take or skip in this order. The state is the minute `c` when the clerk is free and the minute `j` when the judge is free. Taking an order gives `c + a` and `max(j, c + a) + b`, and it is allowed when the second is at most `T`. Store the best points per state.

## Writing The Solution

Read the input, call `bestValue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clerk-types-judge-signs-before-run]]

The time complexity is O(n · T^2) and the extra space is O(T^2).

Common mistake: keeping only the clerk's total time. Two sets with the same typing time can leave the judge free at very different minutes.

**First find the one order that suits every set, then run the knapsack in it.**
