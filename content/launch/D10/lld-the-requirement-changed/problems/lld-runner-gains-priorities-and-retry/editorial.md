## Problem

**Choose the next job by priority, let the plan decide on retries, and keep two kinds of pause apart.**

```text
Input                 Output
12                    yes
runner                yes
plan calm fixed 2 1   bake mail
job mail 3 calm 1     bake 1
job bake 5 calm 0     mail 1
ready                 waiting
tick                  -
tick                  ready
state mail            mail 2
tick                  done
state mail
tick
state mail
```

`bake` has priority 5 and runs first. `mail` fails at clock 2 and can run from 2 + 1 + 1 = 4, so clock 3 passes with nothing to do.

## Understand The Problem

- The old runner forgets a job after one run. Now a job lives on between attempts, so it needs an object of its own.
- Being paused and waiting are independent: a paused job may come back with its wait already over.
- `state` and `ready` speak about the next tick, so both ask with `clock + 1`.

> **Note:** A job may submit another one while it runs, so choose the job first and only then run it.

## Coming Up With The Solution

### Example 1: two jobs, one plan

A plan doubles from 1. Job A fails at clock 1 and may run from clock 3. Job B fails at clock 2, its first attempt too, so it waits 1 as well and may run from clock 4.

**Why this example?** The plan gets the attempt number each time and remembers nobody.

### Brute force

Lists for ready, waiting and paused jobs, with a move for each command. A job that is paused while it waits needs a list of its own, and the order of submitting is lost on the way.

### Optimal

`Task` holds attempts, pause and the clock from which it can run, and answers `canRun(clock)`. The runner filters the tasks, sorts them by priority with a stable sort, and runs the first. Its own stop is one more field that touches no task.

```text
  Runner                      Task                     «interface» Job
  clock, stopped    0..*      priority, attempts  ---->  run(attempt)
  submit, tick   ---------->  readyAt, paused, end
  pause, resume    owns       canRun(clock)            «interface» RetryPlan
  pauseAll, state             run(clock)          ---->  waitAfter(attempt)
                                                          ^    ^    ^
                             one plan, many tasks         |    |    |
                                              FixedRetry -+    |    |
                                              DoublingRetry ---+    |
                                              ZigzagRetry ----------+
                                              (the program's)
```

## Writing The Solution

Make one `Runner`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(j log j) for a tick, with j jobs and the extra space is O(j).

Common mistake: Stopping the runner by pausing every job. Then nobody knows which jobs the user had paused before.

**Keep each fact once, in the object it is about.**
