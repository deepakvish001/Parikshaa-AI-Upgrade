## Problem

**Find the days needed to finish all jobs when each job waits for some others.**

```text
Input     Output
4 4       7
4 3 2 1
3 1
3 2
1 4
2 4
```

Job 3 ends at day 2. Jobs 1 and 2 start then and end at 6 and 5. Job 4 must wait for both, so it starts at 6 and ends at 7.

## Understand The Problem

- A rule `a b` means job `b` cannot start before job `a` is complete.
- Jobs that do not wait for each other run together.
- The answer is the latest end among all jobs.

> **Note:** Job numbers say nothing about order. A job may wait for a job with a bigger number.

## Coming Up With The Solution

### Example 1: two roads into one job

Take durations 2, 5, 1 and rules 1 3 and 2 3. Jobs 1 and 2 start at 0 and end at 2 and 5. Job 3 starts at 5, the later of the two, and ends at 6.

**Why this example?** The two waiting jobs end at different times, so it shows that the slower one decides the start.

### Brute force

Sweep over all rules and push a start later whenever a rule is broken, until a full sweep changes nothing. A chain listed backwards needs about 100000 sweeps of 100000 rules.

### Optimal

The end of a job depends only on the ends of the jobs before it. So handle the jobs in topological order: keep for each job the number of unfinished waiting jobs, and put it in a queue when that number drops to 0. When job `u` leaves the queue its start is final, its end is `start[u] + d[u]`, and every job waiting for it takes the maximum with that end. The answer is the largest end, which is the heaviest path in the graph of rules.

## Writing The Solution

Read the input, call `finishDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bridge-jobs-earliest-finish-da-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: handling jobs in number order, or overwriting a start instead of taking the maximum.

**With no circles, a longest path is one maximum per edge in topological order.**
