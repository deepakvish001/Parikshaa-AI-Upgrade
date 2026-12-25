## Problem

**How can a fixed number of threads run a long line of jobs, survive failures and finish everything before closing?**

```text
Input   Output
3 2     cooks 2
5 7     plates 5 7
        total 12
        together yes
        order kept
```

In sample 2 two cooks share five jobs. Job 2 throws, the cook catches it and takes the next one, so the other four still cook 16 plates.

## Understand The Problem

- `submit` only adds to the line; running the job there would block the caller.
- `close` promises two things: all jobs done and all cooks gone.

> **Note:** The job must run outside the lock, or the cooks would work one at a time.

## Coming Up With The Solution

### Example 1: closing while jobs wait

One cook, jobs A, B and C. The cook takes A. B and C wait in the line. `close()` sets the flag and waits in `join`. The cook finishes A, looks at the line, finds B and runs it, then C. Only now is the line empty and the flag set, so the cook leaves and `join` returns.

**Why this example?** The flag alone must not stop a cook while work remains.

### Brute force

A new thread for each job needs no queue, but a thousand orders would mean a thousand threads, and nothing limits how many run together.

### Optimal

Keep a queue and a flag under one monitor. `submit` adds and calls `notifyAll()`. Each worker loops: it waits while the queue is empty and the flag is off, then removes the oldest job. A `null` means closed and empty, so the worker ends. The job runs after the lock is released, inside `try`/`catch`, so a failure costs only that job. `close` sets the flag, wakes everyone, and calls `join` on each worker.

## Writing The Solution

Make one `KitchenCrew`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Stopping a worker as soon as the flag is set. The jobs still in the line are then silently lost.

**A worker leaves only when the pool is closed and the queue is empty.**
