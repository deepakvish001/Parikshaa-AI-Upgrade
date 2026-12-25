## Problem

**Count the people who are taller than everyone ahead of them in their own column and the two next to it.**

```text
Input   Output
3 3     6
4 0 2
3 5 4
6 5 7
```

Both people in the front row see. In row 2 the people of height 5 and 4 beat the chairs ahead. In row 3 the tallest ahead is 5, so 6 and 7 are counted, which gives 6 people.

## Understand The Problem

- A `0` is an empty chair and is never counted.
- Only rows with a smaller number can block.
- An equal height blocks too.

> **Note:** The three columns matter for every row ahead, not only for the nearest one.

## Coming Up With The Solution

### Example 1: a tall person two rows ahead

Take rows `9 1`, then `1 1`, then `8 10`. Row 1 gives 2 people. In row 2 both are blocked. In row 3, 8 is blocked by the 9, and 10 is taller than 9, so it sees. The total is 3.

**Why this example?** The blocker is far ahead and stands in the next column.

### Brute force

For each person, look at all rows ahead again. With 100000 rows in one column this is about 5 billion looks.

### Optimal

The rows ahead can be summed up by one number per column, the tallest height there. For a row, compare each person with the values of columns `c - 1`, `c` and `c + 1`. After the whole row is checked, raise the column values with this row.

## Writing The Solution

Read the input, call `clearViews`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:open-air-show-clear-view-seats-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: updating a column value before the rest of the row is checked. Then neighbours in the same row block each other.

**Keep only what later rows need from earlier rows.**
