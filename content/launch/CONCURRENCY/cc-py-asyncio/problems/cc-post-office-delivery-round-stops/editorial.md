## Problem

**How do you stop every running delivery after the first failure, and be sure they have really stopped?**

```text
Input    Output
3        stopped 0
5 70 0   ok 41
2 41 0   error 9
3 9 1    bags out 0
```

Postman 1 is done at time 2, so it stays `ok`. Postman 2 fails at time 3. Postman 0 needs time 5, is still out, and is cancelled. Its `finally` returns the bag before the function returns.

## Understand The Problem

- A failure does not stop the other tasks by itself.
- `cancel()` delivers `CancelledError` later, at the task's next step.

> **Note:** a finished task keeps its own result, even if a failure comes afterwards.

## Coming Up With The Solution

### Example 1: the middle one fails

Times are 1, 2 and 3 and the second fails. At time 1 the first finishes; `wait` keeps sleeping because a success is not an exception. At time 2 it wakes with one pending task. That task is cancelled and awaited, and only then is it truly over.

**Why this example?** it has one of each outcome.

### Brute force

Await `gather(..., return_exceptions=True)` and report each outcome. Errors are caught, but every postman walks the whole round, so those who should have been stopped report `ok`.

### Optimal

Make a task for each delivery and keep the list. `asyncio.wait` with `FIRST_EXCEPTION` returns when a task raises or when all are done, and gives the pending set. Cancel each pending task, then await them with `return_exceptions=True`, so their `CancelledError` is collected and their `finally` blocks run. Now every task is done: `cancelled()` means stopped, `exception()` gives the failure, otherwise `result()`. `wait` rejects an empty set, so handle `n = 0` first.

## Writing The Solution

Read the input, call `run_round`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total time) and the extra space is O(n).

Common mistake: returning right after `cancel()`, while the cancelled tasks have not yet run their cleanup.

**Cancel is a request; await it to make it true.**
