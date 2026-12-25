## Problem

**For every hen, find her longest run of consecutive laying days and the run at her latest day.**

```text
Input      Output
1          kali 0 0
5          rani 3 1
rani 3 1
rani 1 2
rani 2 1
rani 5 1
kali 4 0
```

`rani` has days 1, 2, 3 in a row, so the longest is 3. Day 4 has no row, so day 5 stands alone and the current run is 1.

## Understand The Problem

- The register is not sorted.
- A missing day breaks a run, exactly like a zero.
- Another hen never continues a run.

> **Note:** the row above is not always yesterday.

## Coming Up With The Solution

### Example 1: one hen with a hole

Take days 2, 3, 6, 7 with eggs 1, 1, 1, 0. After sorting, day 2 starts a block, day 3 continues it, day 6 starts a new one because the step is 3, and day 7 starts another because it has no egg. The counts are 1, 2, 1, 0, so longest is 2 and current is 0.

**Why this example?** it has both kinds of break.

### Brute force

For each hen, sort her days and walk them with a counter. In pandas, looping over hens and filtering the frame each time is slow with many hens.

### Optimal

Sort by hen and day. A row is a new start if the hen changes, the day step is not 1, or it has no egg. `cumsum` of these flags gives every block its own number. Inside a block, `cumsum` of the laying flag counts the length so far. The maximum per hen is the longest, the last value per hen is the current.

## Writing The Solution

Read the input, call `laying_streaks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the missing days and only cutting at zeros.

**Flag the breaks, add them up, and the islands get names.**
