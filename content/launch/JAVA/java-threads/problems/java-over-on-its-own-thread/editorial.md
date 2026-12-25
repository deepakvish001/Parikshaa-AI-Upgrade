## Problem

**How do you add each over to the board on a thread of its own, and read the board only after that thread is done?**

```text
Input            Output
2                over-1 13 1
6 1 4 0 -1 2 6   over-2 16 3
3 -1 -1 3
```

The first over holds 1, 4, 0, 2 and 6, which make 13, and one wicket. The second over holds two wickets and 3 runs, so the board shows 16 and 3.

## Understand The Problem

- The name printed is the name of the thread that really ran the job.
- The board is printed at once after your method returns, so the work must be finished by then.

> **Note:** the job and the thread are two different things. The `Runnable` says what to do, and the `Thread` says who does it.

## Coming Up With The Solution

### Example 1: one short over

Take the over 2, -1, 4 with the name `over-1`. You build a thread from the job and the name. `start()` makes it run `run()`, which adds 2, records a wicket and adds 4. The main thread sits in `join()` until this is over, and then prints `over-1 6 1`.

**Why this example?** without the wait, the main thread could print before any ball was added.

### Brute force

Call `job.run()` in the method. It is an ordinary method call, so the main thread does the adding. The totals are right, but the printed name is `main`, so the task is not done.

### Optimal

Create `new Thread(job, name)`, call `start()` so that a second path of execution begins, and then call `join()`, which makes the caller sleep until that thread has ended. `join()` also guarantees that the caller sees everything the thread wrote. Each over costs one thread, which is fine for 200 overs.

## Writing The Solution

Read the input, call `playOnThread`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total balls) and the extra space is O(1).

Common mistake: calling `run()` where you meant `start()`, or starting the thread and returning without `join()`.

**`start()` begins the thread, `join()` waits for it.**
