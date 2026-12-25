## Problem

**Count the different blocks of s that have three copies with no shared position.**

```text
Input     Output
abababa   4
```

In abababa the letters a and b occur often enough. ab starts at 0, 2 and 4, and ba at 1, 3 and 5. aba starts at 0, 2 and 4, which overlap, and nothing longer works.

## Understand The Problem

- A copy of length L that starts at x covers positions x to x + L - 1.
- Three copies do not overlap when their starts differ by at least L, one after another.
- Each pattern is counted once, however often it occurs.

> **Note:** To choose three copies, you may always take the very first and the very last occurrence. Moving a copy outwards never creates an overlap.

## Coming Up With The Solution

### Example 1: a copy that is off centre

Say a pattern starts at 0, 3 and 20. The middle is 10. The only other start is 3, so the longest clean length is min(3, 17) = 3. Half of the span would wrongly allow 10.

**Why this example?** It shows that the position of the third copy matters, not only the first and the last.

### Brute force

Try every block and greedily collect copies from left to right. There are about 1.25 billion blocks for 50000 letters, far too many.

### Optimal

Sort the suffixes and compute the common prefix of neighbours. Every maximal range with a common prefix of length at least d stands for all patterns with lengths from the parent's length plus 1 to d, and they share one set of starts. Walk these ranges with a stack. In a range with at least three starts, take the first and last start, find the starts just below and just above their middle with a merge sort tree, and get the longest clean length. Add the number of lengths in the range that do not pass it.

## Writing The Solution

Read the input, call `cleanPatterns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signal-patterns-heard-three-ti-run]]

The time complexity is O(n log^2 n) and the extra space is O(n log n).

Common mistake: assuming that a copy sits exactly in the middle, or scanning every start of a range, which is quadratic on a signal of one letter.

**Fix the two outer copies, then only the start nearest to the middle matters.**
