## Problem

**How do you stop a pool of workers so that nothing in the queue is lost and nobody sleeps for ever?**

```text
Input          Output
2              3 60 2 0
2 3 10 20 30   0 0 0 0
4 0
```

On the first night two workers hold one letter each and the third letter waits, so at most two are handled at once, and all three are done when `shutdown` returns. On the second night there is nothing to handle, yet four sleeping workers must be woken.

## Understand The Problem

- The count and the sum are read the moment `shutdown` returns, so the work must be finished by then.
- The third number shows that the workers really run side by side.

> **Note:** a late `post` must return `false`, which prints as `0`.

## Coming Up With The Solution

### Example 1: closing with letters left

Take one worker and letters 4, 6, 9. The worker holds 4 while 6 and 9 wait. `shutdown` sets the flag. The worker finishes 4, sees that the queue is not empty, and takes 6, then 9. Only then is the queue empty with the flag set, so it returns, and `join` succeeds.

**Why this example?** the stop arrives while work is still waiting, which is where letters get lost.

### Brute force

Let the thread that calls `shutdown` handle what is left by itself. The letters are saved, but `handle` now runs one after another, and a worker that is still asleep must still be woken before `join` can return.

### Optimal

Keep one mutex, one condition variable, a queue and a flag. A worker waits until there is a letter or the flag is set. It returns only when the queue is empty, so a stop never skips a letter. It unlocks before calling `handle`, so others can work and `post` is never held up. `shutdown` sets the flag under the lock, calls `notify_all` because every sleeper must hear it, and joins the threads that are still joinable, which makes a second call harmless.

## Writing The Solution

Make one `Sorter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + k) and the extra space is O(m).

Common mistake: calling `notify_one` at shutdown; one worker leaves and the rest sleep, so `join` never returns.

**Stop means "finish what is queued, then leave", and everyone must be told.**
