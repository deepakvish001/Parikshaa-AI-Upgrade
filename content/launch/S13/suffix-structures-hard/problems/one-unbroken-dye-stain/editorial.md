## Problem

**Count the patterns whose places together stain one unbroken run.**

```text
Input    Output
6        13
aabbab
```

In `aabbab` the patterns `a`, `b` and `ab` leave clean beads between their places. The other 13 different patterns occur once, so they are tidy.

## Understand The Problem

- Overlapping and touching places both leave no clean bead.
- A pattern that occurs once is always tidy.
- Different patterns count once, however many places they have.

> **Note:** On a random strand almost every substring is tidy, about 5 billion, so use 64 bits.

## Coming Up With The Solution

### Example 1: a state where only the longer pattern is tidy

Take `abaaba`. The patterns `ba` and `aba` both end at beads 3 and 6. The gap is 3. `aba` has length 3, so its two places touch and it is tidy. `ba` has length 2, and bead 4 stays clean.

**Why this example?** Both patterns are in one state, so the state gives a smallest tidy length and not a yes or no.

### Brute force

Pour every dye and look at the strand. With 5 billion substrings this never ends.

### Optimal

Two neighbouring ends with gap `g` leave no clean bead exactly when `g` is at most the length. So a state counts its lengths from the largest gap upwards. To get this gap, sort the ends at the top of every heavy path and link them in a list. On the way down delete the ends that the heavy child does not have. Each deletion changes at most two gaps, and a segment tree gives the maximum. Every end is deleted `O(log n)` times in total.

## Writing The Solution

Read the input, call `oneStain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-unbroken-dye-stain-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: believing that gaps only grow on the way down. When the first or the last end goes, its gap disappears.

**Deleting from a sorted list is easier than inserting, so walk the link tree downwards.**
