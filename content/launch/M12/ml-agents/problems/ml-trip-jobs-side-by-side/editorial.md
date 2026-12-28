## Problem

**Run jobs that depend on each other on a few lines, always the ready job with the longest chain behind it, or name the jobs that can never run.**

```text
Input     Output
2         plan 7 7
4 1 2     0 2 0 3
2 2 3 4   loop 3
2 3       0 1 2
4 3 2
1 1 1 1
0 1
1 0
1 2
```

Job 2 has only 3 minutes but a tail of 7, so it goes before jobs 0 and 1 and the trip is planned in 7 minutes.

## Understand The Problem

- The chain is the time with endless lines, so no plan can finish earlier.
- Jobs behind a circle are stuck too, not only those in it.
- Everything that ends at a minute ends before anything starts.

> **Note:** Choosing the longest tail first is a good rule but not always the best plan. The exact best plan is a very hard question.

## Coming Up With The Solution

### Example 1: tea and tickets

Two lines; job 0 takes 4, job 1 takes 1, job 2 takes 1 and unlocks job 3 of 5 minutes. The tails are 4, 1, 6 and 5. At 0 jobs 2 and 0 start. At 1 job 3 is ready and beats job 1. Job 1 starts at 4, and all is done at 6.

**Why this example?** Job 1 was ready from the start and still waits for a job that came later.

### Brute force

Look at all jobs at every minute. With 20,000 jobs of up to 1,000 minutes in one chain that is 20 million minutes with 20,000 looks each.

### Optimal

Take away jobs that wait for nothing; what stays is stuck. The same order read backwards gives every tail in one pass. Then keep running jobs in a heap by their end and ready jobs in a heap by tail and number. Jump to the next end, let all jobs with that end finish, and fill the free lines.

## Writing The Solution

Read the input, call `plan_jobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: Choosing after each single ending. Another job may end at the same minute and unlock something more urgent.

**Finish everything that ends now, then start what the most work hangs on.**
