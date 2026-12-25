## Problem

**For every order, find the final total of all wells when only this order is forgotten.**

```text
Input     Output
4 3       18 24 15
5 4 7 4
1 1 3 6
2 2 4 3
1 3 4 5
```

All orders together give 6, 3, 5, 5. Well 1 ends at 6 because of order 1 alone, so without it the total falls by 1. Order 2 holds down wells 2 and 3, and without it they end at 6 and 7.

## Understand The Problem

- A fill is `max(x, b)`, a drain is `min(x, b)`.
- Their sequence matters, so orders cannot be taken back at the end.
- The totals can pass 2^31.

> **Note:** A well does not care about most orders. The work is to find the few that count.

## Coming Up With The Solution

### Example 1: a fill hidden under a drain

A well starts at 1. The orders are fill to 9, then drain to 4. It ends at 4. Without the drain it ends at 9. Without the fill it ends at 1, because the drain finds nothing to drain. Both orders matter.

**Why this example?** The drain wrote the last height, but the fill made it possible.

### Brute force

Carry out all orders again for each forgotten one. This is about `q · q · n`, far too much.

### Optimal

Sweep over the wells and keep a tree over the orders; an order is switched on at `l` and off after `r`. Each node holds its orders together as `min(max(x, low), high)`. Let the well end at `v`. "Is the water at least `v`?" changes only at orders that force yes or no: a fill to `v` or more, a drain below `v`. The last such order decides, so only its loss can change the answer. The same holds for `v + 1`. That gives at most two orders per well. The tree finds each one from the right, and joins all others on the way up.

## Writing The Solution

Read the input, call `totalsWithoutOne`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-forgotten-pump-order-run]]

The time complexity is O((n + q) log q) and the extra space is O(q + n).

Common mistake: looking only at the order that wrote the last height. The one before it may have made it possible.

**Turn a number into yes/no questions, and each question has one deciding step.**
