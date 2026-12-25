## Problem

**Find the longest stretch whose runs of failures can be fixed with at most `k` visits.**

```text
Input     Output
2 1       4
0110111
```

With `m = 2` and 1 visit, the stretch can hold one run of at most 2 failures. The best length is 4.

## Understand The Problem

- The runs are measured inside the stretch, so a run can be cut by either end.
- A run of length `len` costs `len / m`, rounded up.
- A good scan always ends a run.

> **Note:** A shorter stretch inside a good one is also good, so a window that moves only forward is enough.

## Coming Up With The Solution

### Example 1: a run that is cut at the left

Take `1111100`, `m = 3` and 1 visit. The whole log has a run of 5, which needs 2 visits. Start at the third parcel and the run inside has 3 failures, so 1 visit. The stretch `11100` has length 5.

**Why this example?** The best stretch begins in the middle of a run, so blocks counted from the start of the run would be wrong.

### Brute force

Try all starts and ends and count the runs each time. With 200000 parcels there are 20 billion stretches, far too many.

### Optimal

Move the right end forward. If it is a failure, look at how long its run is inside the window. When that length is 1, `m + 1`, `2m + 1` and so on, one more visit is needed. While visits exceed `k`, move the left end. Removing a failure saves a visit under the same test on the run that starts at the left end. Store where each run ends, so that length is found at once.

## Writing The Solution

Read the input, call `longestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:repair-visits-on-scanner-log-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: allowing `k·m` failures in the window. A visit cannot jump over a good scan.

**When the cost of a window only grows with its length, keep the cost up to date at both ends.**
