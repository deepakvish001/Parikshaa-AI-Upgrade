## Problem

**Count yes or no calendars of `n` days where any `k` days in a row hold at most `m` rings.**

```text
Input   Output
5 3 1   9
```

With at most 1 ring in any 3 days, two ringing days must be at least 3 apart. That gives 1 empty calendar, 5 with one ring and 3 with two rings.

## Understand The Problem

- `k` is the width of the window and `m` the limit inside it.
- A calendar shorter than `k` may still hold only `m` rings.
- `k` is tiny while `n` is huge.

> **Note:** To judge a new day, only the previous `k - 1` days are needed. Older days have left every window that holds the new day.

## Coming Up With The Solution

### Example 1: no two rings in a row

With `k = 2` and `m = 1`, a day after a ring must stay silent. Lengths 1, 2, 3 give 2, 3 and 5 calendars.

**Why this example?** The history is just one bit, and the counts grow like a Fibonacci sequence.

### Brute force

Go day by day, keeping a count for each history. It costs `O(n · 64)`, impossible for `n` near 10^18.

### Optimal

List the histories of `k - 1` days with at most `m` rings. From each, add a silent day, or a ringing day if the ones stay at most `m`. The new history drops the oldest day. This gives a fixed matrix of size at most 64. Start with the all-silent history, which behaves like days before the calendar, apply the matrix `n` times by squaring, and add all entries.

## Writing The Solution

Read the input, call `countCalendars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-bell-calendar-with-limi-run]]

The time complexity is O(S^3 · log n), S ≤ 64 and the extra space is O(S^2).

Common mistake: treating calendars shorter than `k` as free of the rule.

**A short window becomes a small set of states, and a huge length becomes a matrix power.**
