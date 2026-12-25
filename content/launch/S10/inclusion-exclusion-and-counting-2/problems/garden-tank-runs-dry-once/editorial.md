## Problem

**Count the orders of pours and draws that never overdraw and leave the tank empty at some moment.**

```text
Input   Output
2       1
1 1 1   5
0 3 2
```

With h = 1, p = 1, q = 1 the orders are pour-draw and draw-pour. Only the second reaches level 0, so the count is 1.

## Understand The Problem

- The level is a walk with p steps up and q steps down, starting at h.
- It must never go below 0.
- It must touch 0, possibly at the start or at the end.

> **Note:** If q < h the tank cannot empty. If h + p < q some draw must fail.

## Coming Up With The Solution

### Example 1: two buckets and a short day

Take h = 2, p = 0, q = 2. There is one order, draw and draw. It ends at level 0 and never goes below, so the count is 1. The formula gives C(2, 0) - C(2, -1) = 1.

**Why this example?** The empty moment is the very last one, which a careless check misses.

### Brute force

Go through states of pours used, draws used and "was empty". That costs p · q per day, up to 10^12.

### Optimal

We want walks whose lowest level is exactly 0: walks that reach 0, minus walks that reach -1. To count walks that reach level d, mirror the part before the first visit at d. The walk now starts at 2d - h, and it is a plain choice of which steps go up. For d = 0 this gives C(p + q, q - h), and for d = -1 it gives C(p + q, q - h - 1). Build factorials once up to the largest p + q.

## Writing The Solution

Read the input, call `countOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garden-tank-runs-dry-once-run]]

The time complexity is O(N + t), N = largest p + q and the extra space is O(N).

Common mistake: using the usual formula that only forbids overdraws. It also counts days on which water stayed in the tank all day.

**"Lowest point exactly 0" is "reaches 0" minus "reaches -1".**
