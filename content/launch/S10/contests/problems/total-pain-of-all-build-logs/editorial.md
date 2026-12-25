## Problem

**Add up `f * f` over every allowed pass and fail log of `n` days, where `f` counts the fails.**

```text
Input   Output
4 1     16
```

With `n = 4` and `k = 1` no two `F` are side by side. Four logs have one `F` and three have two, so the sum is 4 + 3 · 4 = 16.

## Understand The Problem

- The order of the letters matters for the rule, not for the pain.
- `k` is at most 8, so there are at most 9 possible current streaks.
- `n` can be `10^18`, so walking the days is impossible.

> **Note:** Knowing only how many logs exist is not enough. Squares do not come from counts.

## Coming Up With The Solution

### Example 1: two days with one fail in a row allowed

Take `n = 2`, `k = 1`. Start: streak 0 holds (1, 0, 0). After day 1, streak 0 holds (1, 0, 0) and streak 1 holds (1, 1, 1). After day 2, streak 0 holds (2, 1, 1) and streak 1 holds (1, 1, 1). The squares add to 2, which matches `PF` and `FP`.

**Why this example?** It shows the three numbers moving together, and the forbidden log `FF` never appearing.

### Brute force

Keep a table over the current streak and the number of fails so far, and go day by day. It is right for small `n`, but takes about `n²` steps.

### Optimal

For a group of logs keep the count `c`, the sum `s1` of `f` and the sum `s2` of `f²`. A pass moves the three numbers unchanged to streak 0. A fail moves them to the next streak as `c`, `s1 + c` and `s2 + 2·s1 + c`. All of this is addition with fixed factors, so one day is a matrix of size `3(k+1)`, at most 27. Raise it to the power `n` by squaring and add the `s2` of every streak.

## Writing The Solution

Read the input, call `releasePain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:total-pain-of-all-build-logs-run]]

The time complexity is O((3k + 3)³ log n) and the extra space is O(k²).

Common mistake: reducing `n` modulo `1000000007`. The powers of a matrix do not repeat with that period.

**A sum of squares over many strings needs the count and the plain sum beside it, and then it is linear.**
