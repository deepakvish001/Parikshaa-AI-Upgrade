## Problem

**How do several producers and consumers share a small queue and then all stop cleanly?**

```text
Input     Output
2 2 1     1 2 5 7 9
3 5 2 9   0
2 7 1     0
          0
```

Two waiters put five orders on a rack of size 1, so they often wait for room. Two cooks empty it. The orders made, sorted, are 1 2 5 7 9, with nothing open and nobody running.

## Understand The Problem

- `put` waits while the rack is full, and `get` waits while it is empty.
- `q.join()` returns only when `task_done` was called once for every item put.

> **Note:** the stop value must differ from every real order, including 0.

## Coming Up With The Solution

### Example 1: two cooks, one waiter

The waiter puts 3, then -1. One cook makes 3. Another gets -1, the call raises, and `finally` still calls `task_done`. The waiter is joined, then two stop values go in. Each cook takes one, marks it done and returns.

**Why this example?** the failed order and both stop values were counted, so nothing stays open.

### Brute force

Let one thread take the orders in turn with no queue. The dishes come out the same, but waiters and cooks no longer work at once, and no rack is used.

### Optimal

Start the cooks and the waiters together, because a small rack fills up unless someone empties it. Join the waiters; now no new order can come. Put one stop value for each cook; the queue is first in, first out, so all orders are ahead of them. Join the queue and the cooks. Each cook calls `task_done` in `finally`.

## Writing The Solution

Read the input, call `serve_all`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(m + w + cooks).

Common mistake: testing `if not order`, which also stops at order 0; sending a single stop value; or calling `task_done` only when cooking succeeds.

**One stop for each consumer, one `task_done` for each item.**
