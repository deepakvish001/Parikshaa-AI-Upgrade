## Problem

**How do the entries line up when unmarked ones lead and ties are broken twice?**

```text
Input     Output
1         2:NaN 9:90 4:70
3
4 70 30
2 ? 50
9 90 45
```

In sample 1 entry 2 has no score and is listed first. The marked entries follow from 90 down to 70.

## Understand The Problem

- Missing is not zero: it goes above even a score of 100.
- Score goes downwards, minutes and entry number go upwards.
- The table's own values must stay as they are.

> **Note:** three keys with mixed directions need a list of directions.

## Coming Up With The Solution

### Example 1: a tie at the top

Take entry 5 with score 80 in 25 minutes, entry 2 with 80 in 25, entry 7 with 80 in 20, and entry 9 unmarked. Entry 9 goes first. All others have 80, so minutes decide: entry 7 with 20 is next. Entries 5 and 2 tie again, so the smaller number 2 comes before 5. The board is 9, 7, 2, 5.

**Why this example?** every one of the four rules is used once.

### Brute force

Put the entries into a new list one at a time, each before the first entry it should beat. It needs a long compare function and about n times n steps.

### Optimal

Call `sort_values` with the list `score`, `minutes`, `eid` and the directions `False`, `True`, `True`. Missing values are placed at the end by default, in either direction, so ask for `na_position="first"`. Rows with missing scores are then still ordered by the other keys.

## Writing The Solution

Read the input, call `board_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: filling the missing scores with 0 or a large number; it changes the data that is printed. Another is trusting the default position.

**Think about missing values before you sort, not after.**
