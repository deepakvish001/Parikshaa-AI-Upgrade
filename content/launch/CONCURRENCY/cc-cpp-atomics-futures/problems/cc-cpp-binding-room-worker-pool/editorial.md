## Problem

**How do a fixed number of workers run a queue of jobs and still finish everything before closing?**

```text
Input       Output
2           done 3 check 93 workers 2 peak 2 order -
2 3 4 1 5   done 2 check 57 workers 1 peak 1 order yes
1 2 7 2
```

In round 1 two workers share three jobs, so two run at once and the check is 93. In round 2 one worker runs both jobs in posting order.

## Understand The Problem

- `post` only queues; it must return before the job runs.
- A job runs outside the lock, or no two jobs can overlap.
- Closing means "take no new rest", not "throw the queue away".

> **Note:** the destructor is the only place where the pool is told to stop.

## Coming Up With The Solution

### Example 1: closing with two books still waiting

Take one worker and three books. The worker takes the first book; two books wait. The room is closed: the flag is set and everyone is woken. The worker finishes the first book and looks at the queue. It is not empty, so it takes the second book, then the third. Only now is the queue empty and the flag set, so the worker returns and the destructor's join ends.

**Why this example?** it shows that the leaving test must look at the queue and not only at the flag.

### Brute force

Call the job inside `post`. Every job runs and results are right, at cost O(m), but the caller does all the work, so no two books are repaired together. A thread per job is the other naive idea: it overlaps but has no fixed size.

### Optimal

Start `w` threads in the constructor. Each loops: lock, wait until the queue has a job or the pool is closing, leave if the queue is empty, else pop the front, unlock, run. `post` pushes under the lock and calls `notify_one`. The destructor sets the flag under the lock, calls `notify_all` and joins all threads. The order of checks matters: the queue first, the flag second.

## Writing The Solution

Make one `Pool`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * m) and the extra space is O(m + w).

Common mistake: writing `if (closing) return;` in the worker, which silently loses the jobs that were still waiting.

**A pool closes only when its queue is empty.**
