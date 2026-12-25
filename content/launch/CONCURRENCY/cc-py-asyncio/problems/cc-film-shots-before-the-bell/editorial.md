## Problem

**How do you run shots with at most `k` at once, survive failures and stop cleanly when the bell is set?**

```text
Input    Output
4 2 3    entries 10 cut cut never
2 0 10   peak 2
5 0 20   busy 0 end 3
4 0 30
1 0 40
```

Shot 0 returns 10 before the bell. Shots 1 and 2 are running at time 3, so both are cut. Shot 3 was waiting for a camera and never starts.

## Understand The Problem

- A failure ends only its own shot.
- The bell stops running and waiting shots alike.
- Returning means no camera is in use.

> **Note:** the end time shows that you did not wait for a bell you did not need.

## Coming Up With The Solution

### Example 1: one camera

Take one camera, takes of 2 and 4, and the bell at 3. Shot 0 runs from 0 to 2 and returns its number. Shot 1 starts at 2. At 3 the bell wakes your function, which cancels the task. `take` frees its camera in `finally`, and only then you return. The entries are the number and `cut`.

**Why this example?** it has one finished and one interrupted shot.

### Brute force

If you knew every duration you could compute each start and compare it with the bell. Your function does not know them, so it must react to events.

### Optimal

Fill the list with `never`. Each shot is a task that enters a semaphore, marks `cut`, then stores the result or `spoiled`. Gather the tasks, and wait with `asyncio.wait` for the first of that gather or `bell.wait()`. If the bell came first, cancel every task. Await the gather, so every `finally` has finished, and cancel the bell waiter. Check `bell.is_set()` before starting anything.

## Writing The Solution

Read the input, call `shoot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: cancelling and returning at once, or cancelling only the running tasks, so a waiting one grabs the freed camera.

**Cancel is only a request: await the task to know it has really ended.**
