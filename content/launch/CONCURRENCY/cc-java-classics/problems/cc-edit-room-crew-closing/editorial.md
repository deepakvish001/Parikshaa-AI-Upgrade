## Problem

**How do you build a pool that finishes what it accepted, refuses what comes late, and lives through failing jobs?**

```text
Input     Output
2 4 3     accepted 3 refused 1
ok 5      tries 1 2 1 0
flaky 7   sum 14
chain 2   failed 0
ok 9      follow-ups 0
          threads 2 alive 0
          idle crew closed
```

Three jobs are accepted and the fourth is refused. The flaky job runs twice, so `sum` is 5 + 7 + 2.

## Understand The Problem

- "Closed" is about new jobs from outside, not about work already promised.
- The second try is part of an accepted job, so it must not go through `submit`.

> **Note:** `await` waits for the threads to end, which `join` does exactly.

## Coming Up With The Solution

### Example 1: a failure after closing

One worker, jobs `flaky 3` and `ok 4`, counter closed. The worker takes job 1, which throws. The queue now holds job 2 and then job 1 again. Job 2 runs, then job 1 succeeds. Only now is the queue empty and closed, so the worker ends and `await` returns.

**Why this example?** the retry happens after `shutdown`, and behind the other job.

### Brute force

A new thread for each job needs no queue, but the number of threads grows with the jobs, and the output shows more than `t` threads.

### Optimal

Keep a queue of tasks, each with a flag that says whether it is on its second try, and a `closed` flag, all guarded by one lock. A worker waits while the queue is empty and the pool is open. It leaves only when the queue is empty and the pool is closed. It runs the job outside the lock inside a `try`; on the first failure it adds the job to the queue directly, on the second it counts it. `shutdown` sets the flag and calls `notifyAll()`, and `await` joins the workers.

## Writing The Solution

Make one `CrewPool`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n + t).

Common mistake: letting workers stop as soon as `closed` is set, or waking only one of them with `notify`.

**Shutting down closes the door, not the work already inside.**
