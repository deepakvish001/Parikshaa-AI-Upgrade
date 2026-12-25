## Problem

**How do you hand out numbers without repeats while the board is slow, and without making departments queue behind each other?**

```text
Input   Output
2 3     6 7 1
5 0     7 1
1 2 1   2
1 1 1
2 3 2
```

Patients 1 and 2 share board 1, so they get 6 and 7 one after the other. Patient 3 uses board 2 at the same time, so two boards were busy together.

## Understand The Problem

- Every `await` is a place where other tasks may run.
- "At the same moment" counts different boards, so it rises only if departments work independently.

> **Note:** asyncio has one thread, yet it still has races across an `await`.

## Coming Up With The Solution

### Example 1: two patients, one board

The board shows 3. Both tasks start, both read 3 before anyone writes, and both write 4: one token is lost. With a lock the second task stops at `async with` until the first has written 4, then reads 4 and writes 5.

**Why this example?** it shows the race that the lock removes.

### Brute force

Serve the whole hospital one request at a time, with a single lock shared by all counters. The tokens are right, but a slow board in one department holds up every other department.

### Optimal

Put `self.lock = asyncio.Lock()` in `__init__`, so every counter gets its own. In `take`, do the read, the addition and the write inside `async with self.lock`. A waiting task is woken in the order it arrived, so patients are served in asking order. `async with` also releases the lock if something fails inside. Counters of different boards never touch each other's locks, so they overlap freely.

## Writing The Solution

Make one `TokenCounter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total turns) and the extra space is O(d + p).

Common mistake: locking only the write; the number was read earlier and may be stale.

**Lock the whole read-change-write, and only for the thing it protects.**
