## Problem

**For each 32-bit log, find the longest run of ones after correcting at most one zero.**

```text
Input   Output
1       5
29
```

29 is 11101. The lowest bit is 1, then a single 0, then three 1s. Switching on that 0 joins them into a run of 5.

## Understand The Problem

- A log is always 32 bits wide, so zeros on the left can be changed too.
- At most one bit changes, so a full log stays at 32.
- Every log is answered on its own.

> **Note:** A change never hurts, so you only need to decide which zero it should be.

## Coming Up With The Solution

### Example 1: two runs with one zero between

Take 110111, reading from the right. After three ones, clean is 3 and changed is 3. The zero makes changed 4 and clean 0. The next two ones make changed 6 and clean 2. The answer is 6.

**Why this example?** The single zero sits between two runs, so the change joins them, and the two counters show how.

### Brute force

Switch on each of the 32 bits in turn and measure the longest run. It is correct and cheap here, but it scans the word 32 times and does not work on a long stream.

### Optimal

Read the bits once. Keep the clean run and the run that already used the change. A 1 grows both. A 0 starts the changed run again from the clean run plus 1, and resets the clean run. The best value of the changed run is the answer.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-signal-log-longest-one-run]]

The time complexity is O(32 · t) and the extra space is O(1).

Common mistake: stopping at the highest 1 bit, which forgets that a zero on the left can be changed, or gluing runs that are two zeros apart.

**Two counters are enough: one with the change, one without it.**
