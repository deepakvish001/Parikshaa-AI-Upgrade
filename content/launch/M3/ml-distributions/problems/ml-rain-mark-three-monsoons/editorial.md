## Problem

**For many chances q, find the amount of rain below which a weighted mix of bell curves keeps exactly the part q.**

```text
Input                        Output
2                            40.000000000
2 1                          40.000000000 50.000010494 29.999989506
1 1
20.0 60.0
10.0 10.0
0.500000
1 3
7
40.0
10.0
0.500000 0.841345 0.158655
```

In the first case the kinds at 20 and 60 have equal weights and widths. At 40 the first gives 0.97725 and the second 0.02275, whose average is 0.5.

## Understand The Problem

- The weights become chances only after dividing by their sum.
- The mark can lie where hardly any season falls, between two kinds.
- Every chance has its own answer, so each needs its own range.

> **Note:** Alarm levels, dam heights and forecast ranges are quantiles, and real data is often a mix of several groups.

## Coming Up With The Solution

### Example 1: two kinds with weights 1 and 3

Means 20 and 60, sds 10, q = 0.5. At 40 the chance is 0.25 · 0.977 + 0.75 · 0.023 = 0.26: too small, go right. At 60 it is 0.25 + 0.75 · 0.5 = 0.625: too large. At 50 it is 0.25 · 0.999 + 0.75 · 0.159 = 0.369: go right. The mark is between 50 and 60.

**Why this example?** Three looks cut the range from everything to 10 cm, and no formula was needed.

### Brute force

One chance at a time in plain Python means 40,000 · 45 · 3 calls with loop work around each.

### Optimal

Start every range below the lowest and above the highest possible mark, some sd beyond the means. In each round take all middles, work out the table of kinds against middles, multiply by the shares and move one end of every range. After 45 rounds 900 cm have shrunk to far less than a millionth.

## Writing The Solution

Read the input, call `rain_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · k · 45) and the extra space is O(m · k).

Common mistake: Averaging the marks of the separate kinds. For weights 1 and 3 above that gives 50, where the chance is 0.369 and not 0.5.

**When a rising function cannot be solved, it can still be asked: too low or too high?**
