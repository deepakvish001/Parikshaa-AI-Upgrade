## Problem

**Make as many lenses as possible inside each order's window, with m a day.**

```text
Input   Output
6 2     5
1 1
1 1
1 1
1 2
2 2
2 3
```

Three orders must be made on day 1 and only two fit. The three orders that remain possible all get a lens on days 2 and 3.

## Understand The Problem

- Both ends of a window are allowed days.
- A lens takes one of the `m` places of one day.
- Skipping an order is allowed.

> **Note:** Days go up to a billion, so most of them are empty and must not be visited one by one.

## Coming Up With The Solution

### Example 1: a patient who leaves today

Take m = 1 and orders (1,3), (1,1), (2,2). On day 1 both of the first two wait, and (1,1) goes first. On day 2 (2,2) goes before (1,3). On day 3 (1,3) is made. All three fit.

**Why this example?** Making the flexible order first would have lost one of the others.

### Brute force

Try every set of orders and check whether it fits. That is 2 to the power n sets.

### Optimal

Among the orders that can be made today, the one with the nearest last day has the fewest chances left, so swapping it in never loses anything. Sort by first day. On each day push all newly opened orders into a min-heap of last days, then pop up to m that are still valid, and discard expired ones. If the heap is empty, jump straight to the next first day. Every order enters and leaves the heap once.

## Writing The Solution

Read the input, call `mostOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:eye-clinic-lens-lab-windows-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: serving orders in the order their glass arrived, or treating the last day as already closed.

**With deadlines and unit jobs, do the most urgent first.**
