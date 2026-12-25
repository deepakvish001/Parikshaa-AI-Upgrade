## Problem

**For every group of called actors, square the number of strict records, and add all these squares.**

```text
Input   Output
3       10
3 1 2
```

Only the group 1, 2 has two applauses, so the sum is small enough to check by hand.

## Understand The Problem

- A group keeps the order of the line.
- `r` counts voices strictly louder than all earlier called voices.
- There are `2^n` groups, including the empty one.

> **Note:** We need the sum of squares, so knowing only the number of groups is not enough.

## Coming Up With The Solution

### Example 1: two quiet actors after a loud one

Take voices 4 then 9. The groups are empty, 4, 9 and both. Their `r` values are 0, 1, 1 and 2. The count is 4, the sum of `r` is 4 and the sum of squares is 6. Adding a louder actor uses (r + 1)² = r² + 2r + 1, so the new squares add 6 + 8 + 4 = 18.

**Why this example?** It shows the three numbers we must carry together.

### Brute force

Try all `2^n` groups. With 50000 actors this is hopeless.

### Optimal

A group's future depends only on its loudest voice. For each loudest voice keep `c`, `s`, `q`: groups, sum of `r`, sum of `r²`. Actor `x` can join every group quieter than `x`; these move to state `x` with `(c, s + c, q + 2s + c)`, and they also stay where they were. Groups at `x` or louder can join or not without applause, so they double. A segment tree over voice ranks gives the prefix sum and doubles the louder suffix with a lazy factor.

## Writing The Solution

Read the input, call `sumSquaredRecords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:audition-line-records-squared-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Treating an equal voice as louder, or forgetting to double the louder states.

**For a sum of squares, carry count, sum and square sum together.**
