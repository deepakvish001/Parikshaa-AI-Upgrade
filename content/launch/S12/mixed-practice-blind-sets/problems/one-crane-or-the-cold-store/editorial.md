## Problem

**Pick which boats use the crane, and in which order, so that the fish loss plus the sending prices is smallest.**

```text
Input     Output
4         58
1 9 100
2 6 50
4 4 50
5 1 3
```

Boats 1, 2 and 3 are urgent for their length, so they go first and lose 9, 18 and 28. Boat 4 would then end at hour 12 and lose 12, but sending it costs only 3. The total is 58.

## Understand The Problem

- A kept boat loses value while it waits and while it is unloaded.
- A sent boat costs only `p_i`.
- The crane never needs to stand idle.

> **Note:** The crane order is your choice, not the input order.

## Coming Up With The Solution

### Example 1: a swap of two neighbours

Take boat A with t = 10, d = 1 and boat B with t = 1, d = 10, both kept. A first loses `10 + 110 = 120`. B first loses `10 + 11 = 21`. Only the two swapped boats changed.

**Why this example?** It shows that neither time nor cost alone decides the order, the ratio does.

### Brute force

Try every set of kept boats and every order. Even 15 boats are far too many.

### Optimal

Let boat `a` stand just before boat `b`. Swapping them changes the total only by `t_b·d_a` against `t_a·d_b`. So `a` should go first when `t_a·d_b ≤ t_b·d_a`, that is, smaller `t/d` first. This order holds for every set of kept boats. So sort once, then go through the boats. The state is the total crane time used, at most 6000. Keeping a boat moves from `used` to `used + t` and adds `d·(used + t)`. Sending it stays at `used` and adds `p`. The answer is the smallest entry.

## Writing The Solution

Read the input, call `leastLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-crane-or-the-cold-store-run]]

The time complexity is O(n · T), T is the sum of all t and the extra space is O(T).

Common mistake: keeping a boat just because its own loss is below `p`. It also delays every boat behind it.

**First use a swap to fix the order, then use a DP to choose.**
