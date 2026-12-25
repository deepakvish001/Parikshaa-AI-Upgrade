## Problem

**Count the runs of boats whose OR of codes equals the number of boats in the run.**

```text
Input   Output
3       2
1 2 3
```

In `1 2 3` the first boat alone matches, and so does the whole run with OR 3 and length 3.

## Understand The Problem

- The group number is the OR, so adding a boat never makes it smaller.
- The length grows by exactly 1 per boat, so the two can cross many times.
- Code 0 adds length without adding bits.

> **Note:** Two pointers do not work here, because neither side of the equality wins for good.

## Coming Up With The Solution

### Example 1: a long quiet group

Take codes `0 0 0 4`. Ending at the last boat, every start gives OR 4. The length must be 4, so the start is the first boat, and it is in the range. Ending at the third boat every OR is 0, and no length is 0.

**Why this example?** It shows that one OR value covers many starts, and the length picks one of them.

### Brute force

Try every start and extend to the right. For 100000 boats this is about 5 billion steps.

### Optimal

Fix the last boat. Going left, the OR changes only when a new bit appears, so it takes at most about 18 different values. Build these values from those of the previous boat: OR each with the new code and merge neighbours that became equal, keeping the whole range of starts. For a value `v` only the start `r - v + 1` gives length `v`, so test whether it lies in the range of `v`.

## Writing The Solution

Read the input, call `matchingGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rafted-boats-flag-number-run]]

The time complexity is O(n log A) and the extra space is O(log A).

Common mistake: keeping only one start for each OR value when merging, which drops the longer groups.

**Few different ORs per end, each with a range of starts.**
