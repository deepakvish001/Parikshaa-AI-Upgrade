## Problem

**Run planned jobs in the order of their due times on a given clock, while other threads plan and cancel.**

```text
Input          Output
7              1
after 5 chai   2
every 3 bell   3
next           1: bell
tick 3         2: chai bell
tick 3         9
next           no
cancel 1
```

At time 3 the bell rings and is planned for 6. At time 6 chai, due at 5, runs first, then the bell, which goes on to 9.

## Understand The Problem

- A job's place depends on when it was due, then on its ticket, never on when somebody looked.
- A single job leaves the plan when it starts; a repeated one goes back before it starts.
- The scheduler gets its clock from outside. A test can move ten years in one line.

> **Note:** Jobs are strange code. They may be slow, raise, or call the scheduler again.

## Coming Up With The Solution

### Example 1: a jump over two periods

`every(4, bell)` and `after(6, milk)` are planned at 0. The clock jumps to 9. The bell due at 4 runs and goes back for 8. Milk at 6 runs, then the bell of 8, which goes back for 12. `run_due()` returns 3.

**Why this example?** The repeated job has to go back into the plan while the call is still running.

### Brute force

Keep a list and search the smallest due time before every run. That is right with one thread, and each search costs the whole list.

### Optimal

A heap of `(due, ticket)` gives the earliest job and a map tells which tickets still live. A cancelled ticket only leaves the map, and its heap entry is skipped later. `run_due` repeats three steps: lock, take one job, unlock; run it; look again. Because the job is taken before it runs, a second thread can never take the same one.

```text
  any thread                     Scheduler               Clock
  after, every, cancel ----->  _heap (due, ticket) ---> now()
  next_due                     _jobs ticket -> job, period
                                     ^
  run_due():                         | under the lock, very short
     repeat                          |
        take one due job  -----------+
        run it            (no lock here)
     until none is due
```

## Writing The Solution

Make one `Scheduler`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log n) for a job planned or taken and the extra space is O(n).

Common mistake: Calling the job inside `with lock`. It works until a job, or a thread it waits for, needs the scheduler. Then both wait for ever.

**Hold the lock to decide what to do, let it go to do it.**
