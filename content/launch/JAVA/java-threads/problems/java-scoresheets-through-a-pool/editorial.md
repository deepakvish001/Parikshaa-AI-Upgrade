## Problem

**How do you have a pool add up every scoresheet and get the totals back in order, even when a sheet is torn?**

```text
Input       Output
3           11 -1 12
3 4 6 1     0
2 2 -1
4 0 0 6 6
```

The first sheet gives 4 + 6 + 1 = 11. The second sheet throws at its second ball, so it counts as -1. The third gives 12. No ball was read outside the pool.

## Understand The Problem

- The order of the totals is the order of the innings, not the order in which helpers finish.
- One torn sheet must not spoil the others.

> **Note:** a `Callable` differs from a `Runnable`: it returns a value and may throw.

## Coming Up With The Solution

### Example 1: a torn sheet between two good ones

Take the sheets 1, 2 and a torn one and 5. Submit three tasks and keep three futures. The first `get()` waits and returns 3. The second throws `ExecutionException`, which you catch and write -1. The third returns 5, because the catch covered only the second call.

**Why this example?** it shows that the place of the try decides how much one failure destroys.

### Brute force

A plain loop on the main thread with a try inside gives the same numbers, but the three helpers never work, and the program counts every ball as read outside the pool.

### Optimal

First submit all the tasks, one per innings, so that the helpers can work side by side, and keep the futures in a list in the same order. Then walk the list and call `get()`, which blocks until that task is done. Put a `try` around each single `get()`. The list order gives the output order whatever finishes first.

## Writing The Solution

Read the input, call `totals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total balls) and the extra space is O(t).

Common mistake: reading results in finishing order, or wrapping the whole loop in one `try`.

**Submit all, then get one by one, each with its own catch.**
