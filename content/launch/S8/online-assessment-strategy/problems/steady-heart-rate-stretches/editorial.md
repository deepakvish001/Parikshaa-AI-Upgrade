## Problem

**Count the stretches of at least m readings whose largest and smallest differ by at most d.**

```text
Input       Output
5 2 2       3
4 5 7 3 4
```

`4 5` and `5 7` differ by 1 and 2. `7 3` differs by 4. `3 4` differs by 1. No three readings in a row stay within 2.

## Understand The Problem

- The stretch must be consecutive.
- Both rules must hold together.
- The count can reach 5 billion, so use 64-bit.

> **Note:** A shorter part of a calm stretch is calm. This lets the left edge move only forward.

## Coming Up With The Solution

### Example 1: a window that has to shrink

Readings `6 6 7 9`, d = 1, m = 2. Ending at the second 6 adds 1. Ending at 7 adds 2 (`6 7`, `6 6 7`). At 9 the window shrinks to `9` alone and adds 0. Total 3.

**Why this example?** The third end adds two stretches at once, which shows why counting by ends works.

### Brute force

Extend from each start and stop when the difference passes d. Steady readings make it 5 billion steps.

### Optimal

Keep the smallest left edge for which the window is calm. One queue holds possible maximums in falling order, another possible minimums in rising order. Shrink from the left while their fronts differ by more than d. The good starts for this end are `left` to `right - m + 1`.

## Writing The Solution

Read the input, call `calmStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:steady-heart-rate-stretches-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the `m` rule, or storing the answer in `int`.

**Count by the right end: every valid start forms one block of positions.**
