## Problem

**Which is the longest, leftmost group of equal letters on a bench?**

```text
Input     Output
2         BBB
RRBBB-G   none
------
```

`BBB` is three seats long and beats `RR` and `G`; a bench of only `-` has no stretch at all.

## Understand The Problem

- `-` is never part of an answer, however many stand together.
- The answer is the letters themselves, not their number.

> **Note:** a new stretch must be strictly longer to replace the best.

## Coming Up With The Solution

### Example 1: a tie and a gap

Take `pp-qq`. The stretch `pp` sets best length `2` at start `0`. The `-` moves the start and does not count. Then `qq` also reaches `2`, which is not more than `2`, so the best stays. `substring(0, 2)` gives `pp`.

**Why this example?** it shows both the tie rule and how an empty seat ends a stretch.

### Brute force

For every start and end, check all seats in between and keep the longest part with one letter. With benches of two hundred seats this is much repeated checking, though still fast enough to compare answers.

### Optimal

Walk once with index `i` and keep `start`, the first seat of the current stretch. When `charAt(i)` differs from `charAt(start)`, a new stretch begins at `i`. If the seat is a letter and `i - start + 1` is more than the best length, remember the start and the length. At the end, `substring(bestStart, bestStart + bestLength)` is the answer; a best length of zero means `none`. The second number of `substring` is the index after the last character, not the length.

## Writing The Solution

Read the input, call `longestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `substring(bestStart, bestLength)`, or checking a stretch only when the next letter appears.

**Read with `charAt`, cut with `substring`, and keep the end index one past the last.**
