## Problem

**Strike as few papers as possible so that both timetables read the same.**

```text
Input   Output
mpcem   4
pmcbe
```

In `mpcem` and `pmcbe` the longest list found in both has 3 letters, so 5 + 5 - 6 = 4.

## Understand The Problem

- Letters may be struck from both lists.
- The order of what is left never changes.
- The empty list is allowed when nothing matches.

> **Note:** Counting how often each letter appears is not enough, because order matters.

## Coming Up With The Solution

### Example 1: one swap

Take `xy` and `yx`. Only one letter can survive, either `x` or `y`. So 2 + 2 - 2 = 2 letters are struck.

**Why this example?** Both letters are in both lists, yet only one can be kept.

### Brute force

Make every list that can be left from each timetable and compare. With 2000 papers there are 2^2000 of them.

### Optimal

What remains is a common subsequence, and longer is better. Let `row[j]` be its best length between the letters of `a` read so far and the first j letters of `b`. For a new letter, an equal letter in `b` gives the old value at j - 1 plus 1. Otherwise take the larger of the old value at j and the new value at j - 1. The answer is n + m minus twice the final length.

## Writing The Solution

Read the input, call `fewestStrikes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-sections-paper-order-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: subtracting the common length once instead of twice.

**Keep the longest common part; strike everything else.**
