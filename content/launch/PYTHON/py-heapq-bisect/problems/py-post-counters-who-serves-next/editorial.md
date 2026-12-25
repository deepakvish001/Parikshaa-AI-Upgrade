## Problem

**Which counter does each customer get, and when does the customer finish?**

```text
Input   Output
2 4     1 5
0 5     2 3
0 3     2 7
1 4     1 12
10 2
```

Counters 1 and 2 finish the first two customers at 5 and 3. Customer three takes counter 2 and ends at 7. Customer four takes counter 1, free at 5, but arrives at 10, so ends at 12.

## Understand The Problem

- The choice is by free minute first and counter number second, even if several counters are already idle.
- A customer cannot start before arriving, and a busy counter makes them wait.
- There are always exactly `k` entries to choose from.

> **Note:** the free minute of the chosen counter can be in the past.

## Coming Up With The Solution

### Example 1: an idle counter and a late customer

With two counters, give `(0, 1)` and `(0, 9)`: counter 1 is free at 1, counter 2 at 9. A customer at minute 20 takes counter 1 and ends at 25. The next one, also at 20, takes counter 2, free at 9, and ends at 25.

**Why this example?** the second choice uses the time 9 although both finish together.

### Brute force

Store the free minute of every counter and search for the minimum each time. With 50000 counters and 50000 customers that is 2500 million comparisons.

### Optimal

A heap of `(free_minute, number)` keeps the wanted counter at `heap[0]`, and tuple order gives the tie rule for free. Read the top, compute `end = max(free, a) + d`, then call `heapq.heapreplace(heap, (end, number))`. It removes the top and inserts the new pair with one walk down the heap, cheaper than a pop and a push.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log k) and the extra space is O(k).

Common mistake: adding `d` to the free minute without waiting for the arrival.

**When the smallest item comes back changed, replace it in one step.**
