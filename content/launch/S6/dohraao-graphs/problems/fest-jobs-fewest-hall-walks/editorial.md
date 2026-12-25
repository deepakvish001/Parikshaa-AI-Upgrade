## Problem

**Order all jobs so that the team walks between halls as few times as possible.**

```text
Input     Output
4 2       1
2 1 1 1
1 2
3 4
```

Job 1 is the only job of hall 2 and job 2 waits for it. Doing job 1 first and then crossing once finishes everything, so the answer is 1.

## Understand The Problem

- A rule is an edge from `a` to `b`.
- Only a change of hall between consecutive jobs costs.
- The first hall is free to choose.

> **Note:** Finishing a ready job of the current hall never hurts: it only makes more jobs ready and leaves nothing behind.

## Coming Up With The Solution

### Example 1: two chains that cross

Take jobs in halls 2, 1, 1, 2 with rules 1 2 and 3 4. Starting in hall 2 the team does job 1, walks, does jobs 2 and 3, walks, and does job 4. That is 2 walks. Starting in hall 1 gives job 3, walk, jobs 4 and 1, walk, job 2, also 2.

**Why this example?** Each chain alone needs one change, yet together they need two.

### Brute force

Try every allowed order with memory over sets of finished jobs. It works only for about 20 jobs.

### Optimal

Keep the count of unfinished rules for each job and one ready list per hall. Stay in the current hall while its list is not empty, adding newly ready jobs to their lists. When it is empty, walk once. Do this for both starting halls and keep the smaller count. If some job never becomes ready, there is a circle.

## Writing The Solution

Read the input, call `fewestWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-jobs-fewest-hall-walks-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: taking the most changes along one chain of rules as the answer. Chains that point opposite ways force an extra walk.

**With prerequisites and two types, drain one type before you switch.**
