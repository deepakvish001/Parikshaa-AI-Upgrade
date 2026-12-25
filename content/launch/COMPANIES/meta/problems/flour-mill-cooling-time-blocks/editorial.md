## Problem

**Group the jobs into runs, where cooling time lets later jobs join, and report the runs and busy minutes.**

```text
Input   Output
4 3     2 23
10 16
0 6
8 9
30 32
```

Each job that joins makes the run longer, so the cooling grows from 2 to 3 to 5. Only the job at minute 30 is out of reach.

## Understand The Problem

- The cooling time is `floor((E - S) / q)` for the whole run, not for one job.
- A job starting exactly at the end of cooling still joins.
- The end of a run is the largest end among its jobs.

> **Note:** A plain merge of overlapping jobs is not enough, because the reach goes past the end of the run.

## Coming Up With The Solution

### Example 1: growing reach

With q = 2, a job 0 to 4 reaches 6. A job 6 to 8 joins, and now the run 0 to 8 reaches 12. A job at 11 joins too, although the first run alone could not reach it.

**Why this example?** The reach after a join decides about the next job.

### Brute force

Open a run and search all remaining jobs again and again for one within reach. With 30000 jobs that is hundreds of millions of checks.

### Optimal

Sort by start. Keep the run `S..E`. If the next start is at most `E + (E - S) // q`, set `E = max(E, e)`. The run only gets longer, so the reach never shrinks. Otherwise the run is closed: every later job starts even later. Add its length and cooling and open a new run. Use 64-bit integers.

## Writing The Solution

Read the input, call `millBlocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flour-mill-cooling-time-blocks-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: setting `E = e` without the maximum.

**Sorting works when the reach of a group can only grow.**
