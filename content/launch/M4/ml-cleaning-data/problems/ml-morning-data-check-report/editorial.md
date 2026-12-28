## Problem

**Count four things for every column, give each a verdict, and count the rows that came before.**

```text
Input       Output
1           0 4 1 1
5 3 1 30    2 2 0 2
200 0 1     0 1 0 3
260 50 3    1
230 12 1
228 nan 1
230 12 1
300 nan 1
231 4 1
```

The columns get the verdicts 1, 2 and 3 for a wild voltage, too many gaps and one single value; one row is repeated.

## Understand The Problem

- Gaps are counted in `missing` and nowhere else.
- The verdict is the first true rule, so an empty column is 4 even when 100 percent may be missing.
- `repeated` counts the later rows, not the first one.

> **Note:** A constant column looks healthy: no gap, nothing out of range. Yet it teaches a model nothing, and often it means a stuck sensor.

## Coming Up With The Solution

### Example 1: a small file

One column, limits 0 to 10, `most` 20, values 3, gap, 12, 3. One of 4 is missing, 25 percent. The different values are 3 and 12. One value is outside. The verdict is 2, because the rule for gaps stands above the rule for limits. Rows: only the last repeats, so `repeated` is 1.

**Why this example?** Two rules are true at once, and the order decides.

### Brute force

Walk over every value with a set for each column. With 20 million values a Python loop needs several seconds.

### Optimal

`isnan` gives the gaps. Sorting a column puts equal values side by side and all `nan` at the end, so the changes between present neighbours, plus one, give `distinct`. Comparisons with `nan` are false, so `(table < low) | (table > high)` ignores gaps by itself. For the rows, fill the gaps with an impossible number, sort with `lexsort` and count equal neighbours. `np.select` takes the first true rule.

## Writing The Solution

Read the input, call `check_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c · N log N) and the extra space is O(c · N).

Common mistake: Writing "not inside" for "outside". For a gap both comparisons are false, so "not inside" is true.

**Decide in every check what a gap means, before NumPy decides for you.**
