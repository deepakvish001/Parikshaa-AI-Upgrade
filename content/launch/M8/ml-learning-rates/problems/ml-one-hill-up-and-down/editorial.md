## Problem

**Repair a plan in which the rate climbs once and then falls far below its start, while the momentum moves the other way.**

```text
Input         Output
1             10.000000000 0.950000000
40 9 4 4 10   25.000000000 0.900000000
0.95 0.85 5   40.000000000 0.850000000
0 2 4 6 8     20.500000000 0.900000000
              1.000000000 0.950000000
```

The start is 10, the top 40 and the end 1. Steps 2 and 6 are the middles of the two glides, so each value there is the mean of the two ends.

## Understand The Problem

- Step `peak` belongs to both glides and both give the same value there.
- The last step is `total - 1`, not `total`.
- The end is counted from the start rate, not from the top.

> **Note:** High momentum together with a high rate makes very long moves. That is why the plan lowers one when it raises the other.

## Coming Up With The Solution

### Example 1: a ride of five steps

Take `total` 5 and `peak` 2. The way down has steps 2, 3 and 4, which is two moves. The part done must be 0, 0.5 and 1. The broken program divides by 3 and gets 0, 0.33 and 0.67, so it never arrives. At step 3 it also takes the momentum from the high end and not from the low one.

**Why this example?** With five steps every value can be checked by hand, and both mistakes show.

### Brute force

Take each asked step alone, choose its glide and use the formula. It is right, and slower only because Python handles the steps one by one.

### Optimal

Compute the part done for all steps with one choice between the two lengths, `peak` and `total - 1 - peak`. The bend is 1 at the start of a glide and 0 at its end. On the way down the momentum starts at `low` and ends at `high`, so it needs its own pair of ends, just as the rate does.

## Writing The Solution

Read the input, call `one_hill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: Repairing only the mistake that is easy to see. After every repair, check the first step, the top, the step after it and the last step.

**Test a schedule at its corners: that is where it breaks.**
