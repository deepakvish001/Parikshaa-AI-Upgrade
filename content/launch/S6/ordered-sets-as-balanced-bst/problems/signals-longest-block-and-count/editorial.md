## Problem

**After each fitted or removed signal, report the longest block and how many blocks are that long.**

```text
Input       Output
100 5       70 1
add 30      35 2
add 65      35 1
add 50      50 1
remove 30   50 2
remove 65
```

The signal at 30 leaves blocks of 30 and 70. The one at 65 cuts 70 into 35 and 35. After both 30 and 65 are gone, the signal at 50 alone leaves two blocks of 50.

## Understand The Problem

- The ends `0` and `len` always carry signals, so every new point has a neighbour on both sides.
- Several blocks can have the same length.
- A removal joins two blocks into one longer block.

> **Note:** Because of removals the longest length can grow again, so one stored maximum is not enough.

## Coming Up With The Solution

### Example 1: a line of 12 km

Fit signals at 3 and 9: blocks are 3, 6 and 3, so the answer is 6 once. Fit 6: blocks are all 3, so 3 four times. Remove 3: blocks are 6, 3, 3, so 6 once.

**Why this example?** The longest length falls and then rises again, and the counts move a lot.

### Brute force

Sort all signals after every change and scan all blocks. With 100000 changes this is about 10^10 steps.

### Optimal

Find the neighbours `l` and `r` of `x` in an ordered set. Adding removes one block of length `r - l` and creates `x - l` and `r - x`. Removing does the reverse. An ordered map from length to count takes these three updates, and its last entry is the answer. A length whose count becomes zero must be erased. Each change costs O(log n).

## Writing The Solution

Read the input, call `longestBlocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signals-longest-block-and-coun-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: keeping only a set of lengths. Two blocks of equal length collapse into one entry, and removing one loses both.

**A change in a sorted set of points touches only its neighbours.**
