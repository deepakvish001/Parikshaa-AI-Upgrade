## Problem

**Choose orders for her kiln and at most one for the neighbour to earn the most.**

```text
Input    Output
4        120
3 3 50
2 4 40
2 5 30
6 5 99
```

Handing over the 50 rupee order leaves 4 hours for the orders of 40 and 30, a total of 120.

## Understand The Problem

- A chosen order in her kiln finishes after all the orders fired before it.
- The neighbour's order needs only `t ≤ d`.
- Refusing an order costs nothing.

> **Note:** Any set that can be done on time can be done in deadline order, so sorting loses nothing.

## Coming Up With The Solution

### Example 1: two orders and one helper

Orders (3 hours, by 3, pay 10) and (3 hours, by 4, pay 12). Her kiln can do only one, as both need 6 hours. With the neighbour both are done, for 22.

**Why this example?** It shows that the helper is worth the order that the kiln has no room for.

### Brute force

Each order is refused, fired at home or handed over. That is 3 to the power n plans.

### Optimal

Sort orders by deadline. Let free[x] be the best pay using at most x hours with the neighbour still free, and used[x] the same after using him. An order fits in her kiln when the new total x is at most its deadline. It can also move a free state to a used state, adding its pay and no hours. Update used before free so an order is counted once.

## Writing The Solution

Read the input, call `bestPay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kiln-orders-with-one-handed-ov-run]]

The time complexity is O(n · D), D = largest deadline and the extra space is O(D).

Common mistake: giving the best paid order to the neighbour without thinking. The order to hand over is the one that blocks the most.

**A one-time favour is just a second copy of the table.**
