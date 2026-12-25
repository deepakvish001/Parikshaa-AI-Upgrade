## Problem

**Decide whether the drop can swallow every other drop.**

```text
Input        Output
5 5          NO
30 4 8 6 5
```

The drop starts at 5 and takes 4, 5, 6 and 8 to reach 28. The drop of 30 is still heavier, and nothing else is left, so the answer is `NO`.

## Understand The Problem

- The order of swallowing is free.
- A drop of equal weight can be swallowed.
- The weight only grows, never falls.

> **Note:** Because the weight never falls, a drop that can be swallowed now can also be swallowed later.

## Coming Up With The Solution

### Example 1: an order that matters

Start at 4 with drops `12 3 5`. In the given order, 12 is too heavy at once. Lightest first: 3 makes 7, 5 makes 12, and now 12 is allowed, giving 24. The answer is yes.

**Why this example?** The same drops fail in one order and pass in another, so you must choose the order.

### Brute force

Try every order of the drops and remember the failed sets. With 100000 drops there is no hope of trying orders.

### Optimal

Swallowing any allowed drop only helps, so take the lightest drop first. Sort the weights and walk through them. If the current weight is less than the next drop, every drop left is at least as heavy, so no order can continue. Otherwise add it. The weight can reach about 10^11, so it needs 64 bits.

## Writing The Solution

Read the input, call `canSwallowAll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-bus-window-raindrop-run]]

The time complexity is O(n log n) and the extra space is O(1) besides the sorting.

Common mistake: keeping the weight in a 32-bit integer. It wraps to a negative number, and the answer turns into `NO`.

**When taking something never hurts, take the cheapest first.**
