## Problem

**Find the jobs that every longest chain of the waiting rules contains.**

```text
Input       Output
5 4         2
2 3 3 4 1   1 4
1 2
1 3
2 4
3 4
```

The chains 1-2-4 and 1-3-4 both take 9 days. Job 2 misses one and job 3 misses the other, so only 1 and 4 stay.

## Understand The Problem

- A chain follows rules directly, one job to the next.
- There may be many longest chains.
- A job on one longest chain can be missing from another.

> **Note:** Being on a longest chain is easy to test. Being on all of them needs a look at what else runs at the same time.

## Coming Up With The Solution

### Example 1: a long job beside two short ones

Take job A of 4 days alone, and jobs B then C of 2 days each. Both chains take 4 days. All three jobs are critical, but A overlaps B and C on the time line, so no job is on every longest chain.

**Why this example?** There is no shared job, although every job lies on some longest chain.

### Brute force

Write out all chains, keep the longest ones and intersect their job sets. With forks one after another the number of chains doubles each time.

### Optimal

In topological order compute `start`, the earliest start of each job, and going backwards `tail`, the longest chain that begins with it. A job is critical when `start + tail` is the full length. Every longest chain fills the time from 0 to the end with critical jobs, one after another with no gap. So a critical job is on all of them exactly when no other critical job runs during any part of its time. Sort critical jobs by start, keep the furthest end seen before, and look at the next start.

## Writing The Solution

Read the input, call `mustJobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:theatre-show-jobs-no-chain-ski-run]]

The time complexity is O(n log n + m) and the extra space is O(n + m).

Common mistake: checking only the next job in time. An earlier long job can still be running.

**On a time line, a job that runs alone is a job nobody can replace.**
