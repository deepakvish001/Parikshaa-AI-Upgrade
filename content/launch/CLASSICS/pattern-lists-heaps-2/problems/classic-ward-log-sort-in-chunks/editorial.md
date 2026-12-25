## Problem

**Sort a log in chunks of `m`, merge at most `f` runs at a time, and print the fewest passes and the sorted log.**

```text
Input                  Output
7 2 2                  2
50 20 40 10 70 30 60   10 20 30 40 50 60 70
```

The chunks give 4 runs. Merging 2 at a time leaves 2 runs after pass 1 and 1 run after pass 2.

## Understand The Problem

- A run is a sorted chunk. There are `ceil(n / m)` of them.
- One pass turns `r` runs into `ceil(r / f)` runs.
- If `n ≤ m`, the answer has 0 passes.

> **Note:** The short last chunk is still a run and must be counted.

## Coming Up With The Solution

### Example 1: three runs at a time

Take `n = 10`, `m = 1`, `f = 3`. There are 10 runs. Pass 1 leaves 4 (three full groups and one single run). Pass 2 leaves 2. Pass 3 leaves 1. So 3 passes are needed, even though 9 runs would have needed only 2.

**Why this example?** One extra run costs a whole extra pass. This is where rounding down goes wrong.

### Brute force

Merge a group by looking at the front of every run and taking the smallest. Each output number costs one look per run. With 100000 runs of one line this is about 5 billion looks, too slow.

### Optimal

Keep the front number of each run of the group in a min-heap. Take the smallest, write it, and push the next number of the same run. Each number costs `O(log f)`. Merging the full `f` runs in every group shrinks the count as fast as possible, so the passes are fewest. An interviewer may next ask how to merge with small read buffers, one for each run.

## Writing The Solution

Read the input, call `externalSort`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-ward-log-sort-in-chunk-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: computing the runs as `n // m`, or counting the chunk sort as a pass.

**Sort what fits, then merge the fronts through a heap.**
