## Problem

**Put all jobs into as few shifts as the hour limit and the clashes allow.**

```text
Input   Output
3 5 1   2
3 2 2
2 3
```

Jobs 1 and 2 share a shift of exactly 5 hours, and job 3 must go alone.

## Understand The Problem

- A shift is valid when its hours are at most `H` and no two of its jobs clash.
- Order inside a shift does not matter.
- `n` is at most 14, which points to working with sets.

> **Note:** Sorting by length and filling greedily is not always best.

## Coming Up With The Solution

### Example 1: when the greedy way fails

Take H = 10 and jobs 4, 4, 3, 3, 3, 3. Longest first makes 4+4, then 3+3+3, then 3: three shifts. The split 4+3+3 and 4+3+3 needs only two.

**Why this example?** It shows that a good shift may leave out the second longest job.

### Brute force

Put each job into an old or a new shift and try everything. For 14 jobs without limits that is about 190 million splits.

### Optimal

Write a set of jobs as a bitmask. First mark every set that can be one shift, building it from the set without its lowest job. Then `best[S]` is the fewest shifts for set S. The lowest job of S must be in some shift T, so try every valid `T` inside S that contains it and take `1 + best[S − T]`. All sets and subsets together are about 3^14, under five million.

## Writing The Solution

Read the input, call `fewestShifts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-volunteers-fewest-shif-run]]

The time complexity is O(3^n) and the extra space is O(2^n).

Common mistake: trying all subsets without fixing one job, which counts each split many times.

**For tiny n, let dynamic programming run over sets and their subsets.**
