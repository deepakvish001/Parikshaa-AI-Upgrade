## Problem

**Turn each child's house number into a row of `k` places with a 1 at the place of that house.**

```text
Input      Output
2          0 0 1 0
4 4        1 0 0 0
2 0 -1 2   0 0 0 0
2 3        0 0 1 0
1 1        0 1 0
           0 1 0
```

House 2 puts a 1 at place 2, counted from 0. The child with `-1` keeps a row of zeros.

## Understand The Problem

- The table always has `k` columns, even when some houses are empty.
- A row has one 1 or, for a new child, none.

> **Note:** Models meet names all the time: cities, colours, words. A one-hot row says "which one" without saying that one name is larger than another.

## Coming Up With The Solution

### Example 1: three bus routes

There are 3 routes and the children use routes 1, `-1` and 0. Start with 3 rows of `0 0 0`. Rows 0 and 2 have a route. Write 1 at row 0, column 1 and at row 2, column 0. The rows are `0 1 0`, `0 0 0` and `1 0 0`.

**Why this example?** The child without a route sits in the middle, so you see that leaving a row out does not move the other rows.

### Brute force

Compare every child with every house in two loops. That is 200,000 questions in Python, though only one cell in each row can change.

### Optimal

The cells to change are known at once: row `i`, column `houses[i]`. Keep the row numbers where the house is not `-1`, take the houses of those rows, and write 1 to all these cells in one step. The two arrays have equal length and are read as pairs.

## Writing The Solution

Read the input, call `badge_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * k) and the extra space is O(n * k).

Common mistake: Using `-1` as a column. NumPy counts it from the end, so new children quietly join the last house.

**Name the row and the column of every 1, then write them together.**
