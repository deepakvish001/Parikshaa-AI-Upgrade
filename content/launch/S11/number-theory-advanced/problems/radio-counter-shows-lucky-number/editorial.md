## Problem

**Count the minutes from 1 to N at which a multiplying counter shows the number b.**

```text
Input       Output
12 2 4 10   5
```

With `m = 12` and `a = 2` the counter shows 2 once and then swings between 4 and 8. The number 4 shows at every even minute, so there are 5 points in 10 minutes.

## Understand The Problem

- The counter at minute `k` shows `a^k mod m`.
- `N` can be 10^18, so the minutes cannot be walked.
- `m` may be composite, so some early numbers may never return.

> **Note:** The starting part is at most 30 long, because 2^30 is larger than 10^9.

## Coming Up With The Solution

### Example 1: a short tail before the loop

Take `m = 24`, `a = 2`. The counter shows 2, 4, 8, 16, 8, 16 and so on. The numbers 2 and 4 show once. From minute 3 the loop 8, 16 has length 2.

**Why this example?** It shows that a number can be shown and still never come again.

### Brute force

Walk until a number repeats. The loop can be almost 10^9 long, which is too slow and too big to store.

### Optimal

A prime factor shared by `a` and `m` fills up its whole power in `m` within 30 steps. So from minute 30 the values form a pure loop, where multiplying by `a` can be undone. Walk those 30 minutes. Then find the smallest `t ≥ 1` with `x·a^t = b` by baby-step giant-step. The loop length is the same search with `b` replaced by `x`. The count is `(left - t) / length + 1`. If `b` is not on the loop, a table match can be false, so check it with a fast power.

## Writing The Solution

Read the input, call `countShows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:radio-counter-shows-lucky-numb-run]]

The time complexity is O(√m) and the extra space is O(√m).

Common mistake: using plain baby-step giant-step from minute 0 on a composite `m`. It needs `a` to have an inverse.

**Every such sequence is a short tail followed by a clean loop.**
