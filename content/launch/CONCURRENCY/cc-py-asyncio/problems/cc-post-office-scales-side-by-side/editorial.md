## Problem

**How do you weigh all parcels at once and still list the weights parcel by parcel?**

```text
Input   Output
3       250 900 40
250 3   1 2 0
900 1   3
40 2
```

The three scales run together. They finish as `1`, `2`, `0` because of their turn numbers, but the returned list is still parcel `0`, `1`, `2`. All three were busy at once.

## Understand The Problem

- `weigh(i)` gives a coroutine; it does nothing until it is awaited or made into a task.
- Line 2 shows finishing order, line 1 must keep parcel order.

> **Note:** the order of results and the order of finishing are two different things.

## Coming Up With The Solution

### Example 1: a slow first parcel

Take two parcels, the first needing 4 turns and the second 1. `gather` turns both calls into tasks and starts them. The second finishes after 1 turn, the first after 4. `gather` waits for both and returns the first weight first, because it was passed first.

**Why this example?** it shows that a fast parcel does not jump ahead in the list.

### Brute force

Await `weigh(0)`, then `weigh(1)`, and so on. The weights are right, but each scale waits for the one before, so the total time is the sum of all turns and only one scale is ever busy.

### Optimal

A coroutine object does not run by itself. `asyncio.gather` wraps each one in a task, and the event loop switches between tasks every time one of them awaits. All scales therefore make progress together, and the total is the slowest scale, not the sum. `gather` stores each result at the position of its argument, so no sorting is needed. With no parcels it simply returns an empty list.

## Writing The Solution

Read the input, call `weigh_all`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total turns) and the extra space is O(n).

Common mistake: collecting results with `as_completed`, which gives them in finishing order.

**Start them together, and let `gather` keep the order for you.**
