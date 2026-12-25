## Problem

**How do you turn rows of different lengths into day lists without losing or wasting anything?**

```text
Input     Output
2         days 3
3 5 8 2   5 4
3 4 0 7   8 0
          2 7
```

Both rows have three days, so each day takes one value from field 1 and then one from field 2.

## Understand The Problem

- A row may end early; a missing value is skipped, not filled with `0`.
- A written `0` is a real harvest and stays in its day.

> **Note:** the number of days comes from the longest row, not the first one.

## Coming Up With The Solution

### Example 1: rows of three lengths

Take the rows `[3]`, `[1, 4]` and `[]`. The longest has two values, so we make two empty lists. Row one puts `3` in list 0. Row two puts `1` in list 0 and `4` in list 1. Row three adds nothing. The result is `[[3, 1], [4]]`.

**Why this example?** the second day has one value only, and the empty row costs nothing.

### Brute force

For each day loop over all rows and test whether the row reaches that day. It is short and right, but its cost is rows times days. With 50000 rows and one row of 50000 values that is billions of tests.

### Optimal

Find the width with `max` over the lengths, using `default=0`. Build the day lists with `[[] for _ in range(width)]`, so each is a separate list. Then each row is read once, and `enumerate` gives the day of every value. The cost is the number of rows plus the number of values. `zip(*rows)` is tidy for equal rows, but it drops everything after the shortest one.

## Writing The Solution

Read the input, call `by_day`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + total) and the extra space is O(total).

Common mistake: writing `[[]] * width`, which repeats one list, so every value appears in every day.

**A nested comprehension looks neat, but check how many pairs it visits.**
