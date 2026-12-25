## Problem

**Count the different phrases that have two copies with at least `g` notes between them.**

```text
Input   Output
abcab   3
1
```

In `abcab` with a pause of 1, `a`, `b` and `ab` return in time. Every other phrase appears once.

## Understand The Problem

- Copies must not overlap, and `g` more notes must lie between them.
- A phrase is counted once.
- Only the first and the last copy are needed to decide.

> **Note:** If the first and last copies are far enough apart, the phrase is a refrain; otherwise no other pair is farther.

## Coming Up With The Solution

### Example 1: a block with several lengths

Take `abcxabc` with g 1. The phrases `a`, `ab`, `abc` start at places 1 and 5, and `abc` needs a gap of 3 + 1 = 4, which is there. So all three count. `b` and `bc` start at 2 and 6, and `c` at 3 and 7. The answer is 6.

**Why this example?** Phrases that always appear together share their first and last copy, so one block answers several lengths.

### Brute force

Cut every phrase of every length and remember its first start. For a song of 100000 equal notes this copies about 10^14 letters.

### Optimal

In sorted order, the suffixes that start with a phrase form a block. The blocks nest, and a stack over the LCP array visits each one once. A block whose inner depth is `d` and outer depth is `o` stands for the phrases of lengths `o + 1` to `d`, all with the same starts. With smallest start `low` and largest start `high`, a length `L` works when `L ≤ high - low - g`. So the block adds `min(d, high - low - g) - o` when this is positive. A closing block passes `low` and `high` to the block around it.

## Writing The Solution

Read the input, call `countReturning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:refrain-sung-twice-after-pause-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: comparing only neighbouring suffixes. The farthest starts of a phrase may be far apart in sorted order.

**LCP intervals group substrings that share all their occurrences.**
