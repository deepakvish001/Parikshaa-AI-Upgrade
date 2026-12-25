## Problem

**How many stretches of `w` readings stay within a spread of `d`, and where does the first one start?**

```text
Input            Output
1                1 1
5 3 2
10 11 12 20 21
```

Only the first stretch of three stays within 2 tenths, so the count is 1 and it starts at minute 1.

## Understand The Problem

- Stretches overlap: each minute up to `n - w + 1` starts one.
- The spread is the maximum minus the minimum of the whole stretch.
- A spread equal to `d` still counts.

> **Note:** the two end readings alone say nothing about the middle.

## Coming Up With The Solution

### Example 1: a jump inside a stretch

Take the readings `4 5 9 5 6` with `w = 3` and `d = 2`. The stretches are `4 5 9`, `5 9 5` and `9 5 6`, with spreads 5, 4 and 4. None is steady, so the output is `0 -1`, although `5 9 5` begins and ends with the same value.

**Why this example?** it shows that the middle of a stretch matters.

### Brute force

Slice every stretch in a loop and call `max` and `min` on it. That is correct, but the Python loop runs tens of thousands of times with up to 200 values each.

### Optimal

`sliding_window_view(temps, w)` shows the array as a table with `n - w + 1` rows of `w` values, without copying the data. Take `max(axis=1)` and `min(axis=1)`, subtract and compare with `d`. `np.flatnonzero` lists the steady rows: its size is the count and its first item, plus 1, is the start minute.

## Writing The Solution

Read the input, call `steady_stretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · w) and the extra space is O(n).

Common mistake: making only `n - w` rows, or testing `< d`.

**When every window of a fixed size matters, view the array as a table of windows.**
