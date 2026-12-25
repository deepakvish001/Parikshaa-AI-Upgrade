## Problem

**Count the job sets that fit in g workers and earn at least p.**

```text
Input   Output
3 5 3   4
2 3 2
2 3 1
```

Four sets reach 3 thousand within 5 workers. The single jobs 1 and 3 earn too little, and all three together need 7 workers.

## Understand The Problem

- Every job is used at most once.
- The workers are an upper limit, and the earning is a lower limit.
- The empty set is a valid plan only when `p` is 0.

> **Note:** There are up to 2^100 sets, so the count is taken modulo `1000000007`.

## Coming Up With The Solution

### Example 1: two equal jobs

Take g = 4, p = 3, and two jobs with 2 workers earning 2 each. Start with one plan at (0, 0). After job 1 there is also one at (2, 2). After job 2 there are two at (2, 2) and one at (4, 3), since 4 is capped to 3. The answer is 1.

**Why this example?** It shows the cap: the real earning 4 is stored as 3.

### Brute force

Try all sets of jobs and check both totals. With 100 jobs there are 2^100 sets, so it only helps to test small inputs.

### Optimal

This is a knapsack with two sizes. Let `ways[w][q]` count the sets using `w` workers with earning `q`, where `q` is capped at `p`, because any amount above `p` passes the same way. For each job, add `ways[w - need][q]` into `ways[w][min(p, q + earn)]`, taking `w` from large to small. Sum `ways[w][p]` over all `w`.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-count-farm-job-plans-run]]

The time complexity is O(n · g · p) and the extra space is O(g · p).

Common mistake: running `w` upward, which uses one job again and again, or dropping earnings above `p` instead of capping them.

**If only reaching a target matters, cap the state at the target.**
