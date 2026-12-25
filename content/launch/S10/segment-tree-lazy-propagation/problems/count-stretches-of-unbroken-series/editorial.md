## Problem

**Count the stretches of meters whose series numbers form an unbroken run, repeats allowed.**

```text
Input     Output
4         9
3 1 2 2
```

Of the 10 stretches only `3 1` misses a number, so 9 are complete.

## Understand The Problem

- Repeats never break a lot; only a missing number does.
- Stretches are counted by position, so equal content can count many times.
- A single meter is always complete.

> **Note:** With repeats, the length of a stretch says nothing. You need the number of different values.

## Coming Up With The Solution

### Example 1: a repeat inside a run

Take 6 8 7 7. For the right end at the last meter, look at the four starts. The values largest - smallest - different are: start 1: 8-6-3 = -1, start 2: 8-7-2 = -1, start 3: 7-7-1 = -1, start 4: -1. All four are complete. For the right end at the third meter the starts give -1, -1, -1.

**Why this example?** The last meter repeats a number, and every start stays good although the length grew.

### Brute force

Try every start and extend it, keeping a set, the smallest and the largest. That is about 1.25 billion stretches at the largest size.

### Optimal

A range with `d` different values spans at least `d - 1`, so `largest - smallest - d` is at least `-1`, with equality exactly for complete lots. Sweep `r` and keep this value for every start in a segment tree. A new meter lowers it by 1 for starts after the previous copy of its number. Two monotonic stacks give the blocks of starts whose largest or smallest changes, and each block gets one range add. Start `r` itself is always `-1`, so the root minimum is `-1` and the root count is the number of good starts. Positions not yet reached hold 0 and never count. Since only the root is read, no push down is needed. Total time is O(n log n).

## Writing The Solution

Read the input, call `countLots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:count-stretches-of-unbroken-se-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Lowering the value for every start when a number repeats. Starts left of its previous copy already had it.

**Turn an equality test into "count the minimum" by finding a quantity that can never go below it.**
