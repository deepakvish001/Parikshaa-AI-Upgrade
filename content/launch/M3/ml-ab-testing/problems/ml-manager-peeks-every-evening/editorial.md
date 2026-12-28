## Problem

**Measure how often daily looks raise a false alarm, and find the one line that keeps this under the wanted share.**

```text
Input         Output
1             0.500000000 0.250000000 2.250000000
4 2 1.96 25
1 3
2.5 -1.5
0.4 0.6
-1.0 -3.5
1.2 1.0
```

Run 1 passes 1.96 on evening 1 and then calms down to 0.5. The last evening alone never sees that alarm, a daily look does.

## Understand The Problem

- `var` belongs to the evenings and is the same for all runs.
- An alarm needs a value above the line, not on it.
- Share 1 can never be smaller than share 2.

> **Note:** With two weeks of daily looks at 1.96, a test meant to have 5 percent false alarms has over 20 percent.

## Coming Up With The Solution

### Example 1: three runs, two evenings

Variances 1 and 3, gains (2, 0), (1, 4), (-3, 1). The z values are (2, 1), (1, 2.5), (-3, -1). With line 1.96 all three runs give an alarm at some time and one on the last evening. With 34 percent, one run may stay above; the maxima are 3, 2.5 and 2, so the safe line is 2.5.

**Why this example?** Every run has its largest value on a different evening or side.

### Brute force

Take each value that occurs as the line and count the runs above it. With 60,000 values and 5,000 runs that is far too slow.

### Optimal

Running totals of gains and of variances give the whole table of z. A run gives an alarm somewhere exactly when its largest $|z|$ is above the line, so one number per run is enough. Allow $k$ runs, `percent` of R rounded down, and sort the maxima falling. The value at index $k$ is the smallest line with at most $k$ maxima above it.

## Writing The Solution

Read the input, call `peeking_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(R D + R log R) and the extra space is O(R D).

Common mistake: Using a ready quantile. It blends two runs, and the run that had to stay quiet then lies above the line.

**Judge the largest look, not each look alone.**
