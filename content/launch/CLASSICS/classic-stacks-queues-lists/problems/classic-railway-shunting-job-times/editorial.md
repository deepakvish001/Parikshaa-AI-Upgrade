## Problem

**Find how many minutes each kind of job ran by itself.**

```text
Input       Output
2 4         3 4
0 start 0
1 start 2
1 end 5
0 end 6
```

Job 0 runs from 0 to 6, seven minutes, and job 1 takes 4 of them, so job 0 keeps 3.

## Understand The Problem

- A start is the beginning of its minute, an end is the end of its minute.
- Only the latest started, unfinished job is running.
- The same job number can be inside itself.

> **Note:** Because logs are nested, the job that ends is always the one on top.

## Coming Up With The Solution

### Example 1: one job interrupted twice

Job A runs from minute 0 to 9. B takes minutes 2 to 3 and C takes minute 6. A has 10 minutes in all, B used 2 and C used 1, so A owns 7.

**Why this example?** Two breaks in one run catch a solution that remembers only one of them.

### Brute force

Pair every start with its end, then for every run search all runs for those inside it. With 25000 runs that is hundreds of millions of checks.

### Optimal

Keep the stack of unfinished jobs and `last`, the first moment not yet given to anyone. On a start at `t`, give `t - last` to the top, push the new job and set `last = t`. On an end at `t`, give `t + 1 - last` to the top, pop it and set `last = t + 1`.

## Writing The Solution

Read the input, call `selfTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-railway-shunting-job-t-run]]

The time complexity is O(m) and the extra space is O(m).

Common mistake: Forgetting the `+ 1` for the end minute, or keeping one start time per job number, which fails when a job calls itself.

**Charge the time between two log lines to whoever is on top.**
