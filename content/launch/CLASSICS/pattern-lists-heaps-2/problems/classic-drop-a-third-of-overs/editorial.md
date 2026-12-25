## Problem

**Strike out exactly `n` of `3n` overs so that the early spell minus the late spell is as small as possible.**

```text
Input         Output
2             -2
7 9 5 8 4 6
```

The wall after the third over gives early runs 7 and 5 and late runs 8 and 6. The value is 12 - 14 = -2.

## Understand The Problem

- The order of the remaining overs never changes.
- The early spell lies wholly before the late spell, so a wall separates them.
- The wall can stand after position `n` up to position `2n`.

> **Note:** Left of the wall we want small numbers, right of it large ones, and the two choices are independent.

## Coming Up With The Solution

### Example 1: one over each

Take `n = 1` and runs 6, 1, 8. A wall after the first over gives early 6 and late 8, value -2. A wall after the second gives early 1, the smaller of 6 and 1, and late 8, value -7. The answer is -7.

**Why this example?** The second wall wins because the left side had a choice to make.

### Brute force

Try every set of `n` struck overs. For `n = 33333` the number of sets has thousands of digits, so it cannot run.

### Optimal

Sweep left to right. Keep the `n` smallest runs seen in a max-heap: push the new one, pop the largest, and store the sum. Sweep right to left with a min-heap that keeps the `n` largest. For each wall subtract the right sum from the stored left sum. Everything is `O(n log n)`. An interviewer may next ask for two walls or for a different number struck out.

## Writing The Solution

Read the input, call `minDifference`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-drop-a-third-of-overs-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: fixing the wall in the middle, or keeping the sums in 32-bit integers.

**When two sides are independent, fix the border and let a heap serve each side.**
