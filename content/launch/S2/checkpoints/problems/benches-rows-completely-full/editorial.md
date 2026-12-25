## Problem

**Count the rows with no empty seat and find the first of them.**

```text
Input   Output
4 3     2 2
#.#
###
..#
###
```

Row 1 is `#.#` and has a gap. Row 2 is `###` and is full. Row 3 has two gaps. Row 4 is full. So there are 2 full rows and the first is row 2.

## Understand The Problem

- `hall` has one string for each row.
- `#` is a taken seat and `.` is an empty one.
- Row numbers start from 1, not from 0.

> **Note:** A row is judged alone; the other rows do not matter.

## Coming Up With The Solution

### Example 1: three short rows

Take the rows `##`, `#.` and `##`. Row 1 has no gap, so the count is 1 and the first row is 1. Row 2 has a gap. Row 3 has no gap, so the count is 2, but the first row stays 1. The answer is 2 1.

**Why this example?** The second full row must not replace the saved number.

### Brute force

Count the taken seats in every row and keep the rows where the count is `c`. It costs the same as the best way, because every seat is read once.

### Optimal

Go through the rows from the front. In each row, assume it is full and change that as soon as you see a `.`. If it stays full, add 1 to the count, and if no first row is saved yet, save `i + 1`.

## Writing The Solution

Read the input, call `fullRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:benches-rows-completely-full-run]]

The time complexity is O(r · c) and the extra space is O(1) besides the grid.

Common mistake: printing the index `i` in place of `i + 1`, or saving the row number again at every full row.

**Save the first match only once.**
