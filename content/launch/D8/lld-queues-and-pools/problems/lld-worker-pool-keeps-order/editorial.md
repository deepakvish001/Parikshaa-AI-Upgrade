## Problem

**Let a fixed crew of threads do lists of jobs and answer in the order of each list.**

```text
Input     Output
4 3       10 12
run 5 6   -
run       left 0
close     closed
run 8     extra 0 left 0
```

The two jobs may end in any order, and still 10 stands before 12. The closed pool has no thread left and refuses the next list.

## Understand The Problem

- The threads live as long as the pool; a list of jobs comes and goes.
- A raised exception is a result like any other, with `False` in front.
- Two callers share the workers, but not the results.

> **Note:** A caller only sees `run`. How many threads there are and which one does what stays inside.

## Coming Up With The Solution

### Example 1: two workers and a slow first job

Jobs A, B and C, two workers. A and B start. B ends first and writes to place 1, its worker takes C. C raises, and the error goes to place 2. At last A writes to place 0. The caller has counted three ends and gets A, B, C.

**Why this example?** The jobs end as B, C, A, and yet nobody has to sort anything.

### Brute force

Do the jobs in a plain loop. The order is right, but ten jobs that each wait for a slow answer take ten times as long.

### Optimal

The pool owns one queue and its threads. `run` makes a list with a place for each job and a counter of ended jobs, both of its own. A task is a job together with its place: it writes there, good or bad, and counts itself. For closing, one stop mark for each worker goes behind the last task, and `close` joins all of them.

```text
   run(jobs)                    WorkerPool
   results = [ _ , _ , _ ]      _tasks: queue ---> worker 1
        ^                          ^         \---> worker 2
        |                          |          \--> worker 3
        |   task: index + job -----+                  |
        +---- writes to its own index <---------------+

   each run has its own results; the pool has only queue and threads
```

## Writing The Solution

Make one `WorkerPool`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is about the time of all jobs divided by the workers and the extra space is O(n) for n jobs.

Common mistake: Keeping `self.results` in the pool. With one caller every test is green; with two callers the lists mix.

**The pool owns the workers, each run owns its results.**
