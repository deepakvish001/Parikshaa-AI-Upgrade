## Problem

**Find the least total time to finish all jobs when a job may start only after the jobs it waits for.**

```text
Input     Output
4 4       8
3 2 4 1
1 2
1 3
2 4
3 4
```

Job 1 takes minutes 0 to 3. Jobs 2 and 3 then run side by side until minutes 5 and 7. Job 4 needs both, so it starts at 7 and ends at 8.

## Understand The Problem

- A rule `a b` is an arrow from job `a` to job `b`.
- Jobs without a chain between them run at the same time.
- A circle of arrows means `-1`.

> **Note:** The answer is the heaviest chain of jobs, where the weight of a chain is the sum of its times, and not the number of jobs in it.

## Coming Up With The Solution

### Example 1: two jobs feeding one

Take times 6, 2 and 3 with rules `1 3` and `2 3`. Jobs 1 and 2 finish at 6 and 2. Job 3 starts at 6 and finishes at 9, so the answer is 9.

**Why this example?** The slower of the two earlier jobs decides the start.

### Brute force

Push finish times along all rules again and again until nothing changes. A chain of 100000 jobs needs about 100000 rounds of 100000 rules, which is far too slow.

### Optimal

Count for each job how many rules block it. Put jobs with zero in a queue. Take a job, set its finish to its start plus its time, and update the start of every job after it. Lower their counts and queue those that reach zero. If fewer than n jobs were taken, a circle exists.

## Writing The Solution

Read the input, call `readyTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:annual-day-jobs-shortest-time-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: forgetting to check for a circle and printing the best finish anyway.

**Waiting rules plus unlimited helpers means longest path in topological order.**
