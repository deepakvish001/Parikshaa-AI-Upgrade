## Problem

**How do we point at the largest reading of a window without changing the log?**

```text
Input       Output
5 3         2 7 7
2 7 4 7 1   4 7 14
1 5         1 2 16
3 5
1 1
```

Hours 2 and 4 both read 7. For the whole log the earlier one, hour 2, is chosen; from hour 3 on only hour 4 is left.

## Understand The Problem

- `first` and `last` are both inside the window.
- The answer is a place, returned as a pointer, not only a value.

> **Note:** `const int *` promises not to write to the reading; the pointer itself may still move.

## Coming Up With The Solution

### Example 1: a cold window

Take -6, -2, -2. Start with `best` on -6. The next reading -2 is larger, so `best` moves there. The last -2 is equal, not larger, so `best` stays. The answer is hour 2.

**Why this example?** it has only negative values and a tie, the two places where a quick solution slips.

### Brute force

Copy the window and sort the copy. It finds the value, but loses the place, and needs extra memory and time for every question.

### Optimal

Set `const int *best = first` and walk `p` from `first + 1` while `p <= last`. When `*p > *best`, set `best = p`. In `add_to`, the parameter `long long *const total` is a fixed pointer: we do not move it, we only write `*total += *value`. The total is `long long` because 2000 values of one billion do not fit in an `int`.

## Writing The Solution

Read the input, call `warmest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * q) and the extra space is O(1).

Common mistake: starting the largest value at 0, which fails when every reading is below zero.

**Start from the first element, and let `const` say what you will not change.**
