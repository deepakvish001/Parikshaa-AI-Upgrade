## Problem

**Find the jobs that fall on the same day in every allowed order.**

```text
Input   Output
4 4     2
1 2     1 4
1 3
3 4
2 4
```

In sample 1 job 1 must come before all others and job 4 after all others. Jobs 2 and 3 have no rule between them, so each can take day 2 or day 3. The answer is jobs 1 and 4.

## Understand The Problem

- A rule may act through a chain: `a` before `c` and `c` before `b` force `a` before `b`.
- A job is certain only when every other job is tied to it, before or after.
- A loop of rules means no order exists.

> **Note:** Repeated rules change nothing.

## Coming Up With The Solution

### Example 1: two roads that meet again

Jobs 5, 6, 7, 8 with rules 5-6, 5-7, 6-8. Job 5 is first in every order, so day 1 is certain. Job 6 and job 7 have no rule between them, and job 8 can be before or after job 7. Only job 5 is certain.

**Why this example?** Job 7 looks fixed in one order, but another order moves it.

### Brute force

From every job, search forwards and backwards, and check that together they cover all jobs. That is about 50000 searches over 100000 items, far too slow.

### Optimal

Build any one order by taking jobs with no open rules. If some job never gets free, print -1. A certain job sits at the same place i in this order. It must lead to every job after place i. That holds exactly when each later job has a direct rule from a job at place i or later, because we can then walk back to i. So keep, for every place, the latest place that has a rule into it, and take a suffix minimum. In the mirror way, every earlier job needs a rule to a job at place i or earlier, which a running maximum of the earliest targets checks.

## Writing The Solution

Read the input, call `certainJobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dry-dock-jobs-with-a-certain-d-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: calling a job certain because it was the only ready one at that moment. An earlier job may still move past it.

**One order plus two running extremes answers a question about all orders.**
