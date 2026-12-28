## Problem

**Repair a chain of stumps so that every round mends only what is still missing.**

```text
Input         Output
1             4.250000 1.187500
4 1 2 2 0.5   0.916667 6.250000
0
1
2
3
0 0 4 8
1.5
9
```

After round 1 the guesses are 1.5, 1.5, 4.5, 4.5, so the missing parts are -1.5, -1.5, -0.5, 3.5. Round 2 is fitted to these.

## Understand The Problem

- The missing part is the target minus the full guess of this moment.
- Training rows and new rows take the same step.
- A value on the cut goes left everywhere.

> **Note:** The broken program looks fine at first because its first round is right for the training rows; only later rounds show the fault.

## Coming Up With The Solution

### Example 1: two rows with rate 0.5

Targets 0 and 8, mean 4. Round 1 moves the guesses to 2 and 6. Missing now: -2 and 2, so round 2 moves them to 1 and 7. The broken program moves the first row by -2, -1, -1.5 and so on: after three rounds it stands at -0.5, past its target 0, and walks on.

**Why this example?** Two rows are enough to see a guess go past its target.

### Brute force

Store all stumps and add them all again for each guess. It is slow, but it follows the formula word for word.

### Optimal

Hold one running guess for each training row. After a stump, move it by `rate` times the stump and measure `missing` from that running guess. Move the new rows by the same `rate` and send a value on the cut to the left, as in training.

## Writing The Solution

Read the input, call `boost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds * d * n log n) and the extra space is O(n * d + m).

Common mistake: Stopping after the training error looks good. It says nothing about the code that serves new rows.

**Each round must know everything the earlier rounds already did.**
