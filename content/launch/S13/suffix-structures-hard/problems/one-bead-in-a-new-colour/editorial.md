## Problem

**Paint one bead in a new colour so that the number of different patterns is largest.**

```text
Input    Output
6        5 18
abaaab
```

Painting bead 5 of `abaaab` gives 10 patterns with the new colour and keeps 8 old ones. No other bead gives 18.

## Understand The Problem

- All patterns with the new colour are different, because that colour sits at one place only.
- An old pattern stays if at least one of its places is untouched.
- On equal variety the smallest bead number wins.

> **Note:** The variety can be about 5 billion, so use 64 bits.

## Coming Up With The Solution

### Example 1: overlapping places of one pattern

Take `aaaa`. The pattern `aaa` ends at 3 and at 4. Its places are beads 1-3 and 2-4, so painting bead 2 or 3 destroys it. The formula says the same: from `4 - 3 + 1 = 2` to `3`. For `aa`, with ends 2 and 4, the interval from 3 to 2 is empty: it always survives.

**Why this example?** Longer patterns of one string can be destroyed while shorter ones are safe.

### Brute force

Paint each bead and count all patterns again. Even with a fast count this is about 10 billion steps.

### Optimal

Painting bead `i` creates `i * (n - i + 1)` new patterns. A pattern of length `l` with first end `a` and last end `b` is lost exactly for the beads from `b - l + 1` to `a`. All patterns of one automaton state share `a` and `b`, so their left ends are consecutive numbers. Two marks in a second difference array add all left ends, and one mark removes them after `a`. Then one pass gives the loss for every bead.

## Writing The Solution

Read the input, call `bestBead`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-bead-in-a-new-colour-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking only at the first place of a pattern. It may survive at a later one.

**Only the first and the last occurrence decide whether one bead can destroy a pattern.**
