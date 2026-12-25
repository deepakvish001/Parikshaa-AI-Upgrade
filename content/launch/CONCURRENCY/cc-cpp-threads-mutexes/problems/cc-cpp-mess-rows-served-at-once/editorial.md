## Problem

**How do you run `k` jobs together, each on its own thread, and return only when all are done?**

```text
Input     Output
3         7 5 3
2 3 4     threads 3 finished 3 together yes
1 5
3 1 1 1
```

There are three rows, so three new threads are made. They total 7, 5 and 3 rotis, all three finish before `serveAll` returns, and all were working together.

## Understand The Problem

- Every row needs a thread of its own, not the thread that runs `main`.
- "Together" means no row may be finished before the last one has started.
- `join()` waits until that thread has ended.

> **Note:** a `std::thread` starts to run the moment it is made; there is no separate start call.

## Coming Up With The Solution

### Example 1: two slow servers

Take two rows. Make thread 0: it begins serving at once. Make thread 1 without waiting: it begins too, so both are at work. Now join thread 0, which may take a moment, then join thread 1. Only after both joins does the function return, and both totals are ready.

**Why this example?** it shows that starting and waiting are two separate steps, and that their order matters.

### Brute force

Calling `serve(i)` in a plain loop gives the right sums, but the rows are served one after another on one thread. With `k` slow rows the time is `k` times one row.

### Optimal

Start all the threads in one loop and store them in a `vector<thread>`. Wait in a second loop with `join()`. A thread that is neither joined nor detached ends the whole program when it is destroyed, and a detached thread cannot be waited for, so `join` is what is needed here.

## Writing The Solution

Read the input, call `serveAll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total rotis) and the extra space is O(k).

Common mistake: joining inside the first loop; the program still prints right sums, yet only one thread works at any moment.

**Start all first, join all afterwards.**
