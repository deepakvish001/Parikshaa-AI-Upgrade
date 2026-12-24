## Problem

**Count the timetables that obey both the neighbour rule and the multiple-of-3 rule.**

```text
Input   Output
5       36
```

For 5 days there are 32 timetables without a hard day and 4 with hard days on 1, 3 and 5, so 36.

## Understand The Problem

- Each day is `H`, `E` or `F`.
- No two `H` may touch.
- The number of `H` must leave remainder 0 when divided by 3.

> **Note:** We do not need the exact number of hard days, only its remainder, because the final rule looks only at that.

## Coming Up With The Solution

### Example 1: what six counters hold

After 1 day there are 2 timetables ending soft with remainder 0, and 1 ending hard with remainder 1. After 2 days, soft with remainder 0 is 4, soft with remainder 1 is 2, and hard with remainder 1 is 2.

**Why this example?** It shows how a count moves to the next remainder only when a hard day is added.

### Brute force

Write all 3 to the power n timetables and check them. Even 30 days is too much.

### Optimal

Keep `soft[k]` and `hard[k]` for remainder `k`. A new soft day has 2 marks, so `soft[k]` becomes twice the sum of old `soft[k]` and `hard[k]`. A new hard day follows only a soft day, so `hard[k]` becomes old `soft[k-1]`. Start with `soft[0]` as 1 and add `soft[0]` and `hard[0]` at the end.

## Writing The Solution

Read the input, call `countTimetables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hard-papers-in-threes-timetabl-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: counting E and F as one mark. They are different timetables, so a soft day has weight 2.

**When a rule needs "a multiple of k", carry the remainder in the state.**
