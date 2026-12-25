## Problem

**Count the different pieces of the tape whose airtime is between `lo` and `hi`.**

```text
Input   Output
-.-.    4
1 4
```

The tape has `.`, `-`, `-.` and `.-` inside the range. Every longer piece takes more than 4 units.

## Understand The Problem

- A piece is a substring, so it is a prefix of some suffix.
- Airtime only grows when a piece gets longer, so for one start the good lengths form one range.
- Equal pieces count once.

> **Note:** The answer can be near 5 billion, so use a 64-bit integer.

## Coming Up With The Solution

### Example 1: a tape of three dots

Take the tape `...` with lo 2 and hi 3. The sorted suffixes are `.`, `..`, `...` with LCP 0, 1, 2. The first suffix has no good length. The second adds length 2. The third has good lengths 2 and 3, but 2 is already counted, so it adds 1. The answer is 2.

**Why this example?** Every suffix repeats a part of the one before it, so it shows how the LCP removes repeats.

### Brute force

Cut every piece and put the good ones in a set. A tape of 100000 signals has about 5 billion pieces, so this cannot finish.

### Optimal

Every different substring appears once as a new prefix in sorted suffix order: the suffix at position p brings the lengths above `lcp[p]`. Two pointers give each start its first and last good length, because a later start never needs an earlier end. So each suffix adds the number of lengths in its range that are also above `lcp[p]`.

## Writing The Solution

Read the input, call `countPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:morse-pieces-within-airtime-li-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: subtracting the LCP from the size of the range. The repeated lengths may be shorter than the range, and then nothing should be removed.

**The LCP removes repeats from the bottom, so cut the range from the bottom too.**
