## Problem

**For every k, find the most copies of the first k letters that fit in the string without sharing a letter.**

```text
Input    Output
ababaa   4 2 1 1 1 1
```

In `ababaa` the letter `a` gives 4 copies and `ab` gives 2. The pattern `aba` appears twice but the two overlap, so the answer is 1.

## Understand The Problem

- `s` is the log, and the pattern of length `k` is its own beginning.
- Copies may touch each other, but they may not share a letter.
- All `n` answers are wanted, so one pass over the string for every `k` is too slow.

> **Note:** All copies have the same length, so taking the leftmost free one each time is best: it ends earliest and leaves the most room.

## Coming Up With The Solution

### Example 1: a log with overlapping copies

Take `aaaaa` and k = 2. The pattern starts at positions 0, 1, 2 and 3. Mark position 0, jump to position 2 and mark it, then jump to 4, where no copy starts. The answer is 2.

**Why this example?** It shows that the number of copies is not the number of places where the pattern appears.

### Brute force

For every k, compare the pattern at each position and pick copies. This is n rounds over n positions, about 10^10 steps.

### Optimal

The Z-array gives for each position how far it matches the start, so a copy of length k starts where z is at least k. As k grows, positions only drop out, never come back. Keep a disjoint-set pointer to the next position that is still alive. For each k start at 0, count, and jump to the next alive position at least k further. There are at most n / k jumps, and n / 1 + n / 2 + ... is about n log n.

## Writing The Solution

Read the input, call `separateCopies`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parking-log-separate-morning-c-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting overlapping appearances, or walking over all positions for every k.

**When answers for length k need only n / k jumps, all lengths together are cheap.**
