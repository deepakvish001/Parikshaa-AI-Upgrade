## Problem

**How do you find a seat and add a column when every row has its own length?**

```text
Input     Output
3         2
3 1 2 3   11
2 4 5     3 1 9 3
3 6 7 8   2 4 5
3         3 6 7 8
1 2
3 1
2 2 9
```

Seat 2 is in the first row. Column 1 takes the first number of all three rows.

## Understand The Problem

- `rows[i]` is an `int *`, and `len[i]` says how far it may be used.
- Seats are numbered across rows, so rows must be skipped one by one.

> **Note:** the program stores the rows in memory in a different order, so `rows[0] + k - 1` lands in the wrong place.

## Coming Up With The Solution

### Example 1: skipping rows

Take rows of 2, 0 and 4 seats and ask for seat 5. Row 1 has 2 seats, so 3 remain. Row 2 has none, so 3 remain. Row 3 has 4, and 3 fits: the answer is `rows[2] + 2`.

**Why this example?** it has an empty row and a seat in the middle of a row.

### Brute force

List every seat as a row and a column, and look the number up in the list. It is right but builds a list that is never needed.

### Optimal

Subtract whole row lengths from `k` while `k` does not fit; the first row with `k <= len[i]` holds the seat, at `rows[i] + k - 1`. Returning the address lets the caller read or change the seat. For a column, check `c <= len[i]` before touching `rows[i][c - 1]`, because a short row has no such seat.

## Writing The Solution

Read the input, call `kth_seat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * r) and the extra space is O(1).

Common mistake: thinking that a table of pointers is one block like `int a[r][10]`. Nothing says where the next row begins. Another one is reading a column from a row that is too short, which is memory that belongs to someone else.

**With jagged rows, every row carries its own length, and you must ask it each time.**
