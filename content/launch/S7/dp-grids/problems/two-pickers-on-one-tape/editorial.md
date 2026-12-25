## Problem

**Find the most beans two pickers can collect while their gap stays in range.**

```text
Input     Output
3 4 2 3   23
5 0 0 1
0 9 9 0
4 0 0 4
```

The gap must be 2 or 3 columns, so only one of the two 9s fits. Picking 5 and 1, then 9, then 4 and 4 gives 23.

## Understand The Problem

- In each row both pick one column each.
- The right sister is always `low` to `high` columns to the right of the left one.
- Each moves at most one column between rows.

> **Note:** Since `low` is at least 1, they never share a column, so no bean is counted twice.

## Coming Up With The Solution

### Example 1: a greedy choice that fails

Suppose the first row has big numbers on the left and the last row has big numbers far on the right. The pair that looks best in row 1 may be too far to reach that field in time, because each moves only one column per row.

**Why this example?** It shows that we must keep every pair alive, not just the best one.

### Brute force

Try all start pairs and, in every row, all 9 pairs of moves. With 70 rows this is far too many.

### Optimal

The two columns of the current row are enough to know what can happen next. So the state is (row, `a`, `b`). For every allowed pair add the two values to the best of the 3 by 3 pairs around it in the row above; pairs that break the gap rule hold a very small value and are never chosen. A border of one column around the table removes the edge checks. Only the last row of pairs is stored. The answer is the largest value in the last row.

## Writing The Solution

Read the input, call `bestHarvest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-pickers-on-one-tape-run]]

The time complexity is O(9 · n · m^2) and the extra space is O(m^2).

Common mistake: choosing the path of each sister alone and then checking the gap, which misses the pairs that fit.

**Two walkers that move together make one state with two columns.**
