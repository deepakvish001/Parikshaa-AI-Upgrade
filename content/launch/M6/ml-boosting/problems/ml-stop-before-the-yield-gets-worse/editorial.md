## Problem

**Follow each error curve, find the round where patience runs out, and tell what was kept, wasted and missed.**

```text
Input                   Output
1                       2 4 2 2.000000000
2 6 2 0.1               5 6 1 0.000000000
5 4 3.95 3.92 3 2
nan 6 5.5 inf 5.3 5.3
```

In run 1 the error 4 of round 2 is the last real gain. Two tiny falls use up the patience of 2, and the drop to 2 later is never seen.

## Understand The Problem

- Small falls are compared with the last counted error, not with the round before.
- A broken round costs one wait, like any round without a gain.
- `missed` tells whether the patience was too short.

> **Note:** The kept model is the one of the best round. A common fault in real projects is to keep all trees up to the stop.

## Coming Up With The Solution

### Example 1: a short run

Errors 8, 6, 5.9, 5.7, 6.2 with gain 0.2 and patience 2. Rounds 1 and 2 count. 5.9 is 0.1 lower: wait 1. 5.7 is 0.3 under 6: it counts, wait 0. 6.2: wait 1. The log ends: best 4, stop 5, wasted 1, missed 0.

**Why this example?** Round 4 counts only because it is compared with 6 and not with 5.9.

### Brute force

Read each run alone with plain conditions. The work is the same, but every number costs a slow Python step.

### Optimal

Hold three numbers a run: the last counted error, its round, and the wait. Start the error at infinity, so the first finite one counts by itself. In each round make one mask of the runs that go on, have a finite error and fall far enough. Set the three arrays from it, then mark the runs whose wait has reached the patience. The lowest error of a row is found at the end, with broken values replaced by infinity.

## Writing The Solution

Read the input, call `read_runs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K R) and the extra space is O(K R).

Common mistake: Lowering the remembered error at every small fall. Then a slow but steady fall never counts, and the run is stopped while it is still learning.

**Remember the last real gain, count the wait, and keep the trees up to that gain.**
