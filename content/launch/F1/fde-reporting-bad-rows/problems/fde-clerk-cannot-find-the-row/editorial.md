## Problem

**Turn "record 3, column age" into the name of the cell that the clerk sees on his screen.**

```text
Input
2
{"rows": [["name", "class", "age"], ["Asha", "6", "11"], [], ["Imran", "6", "41"], ["Lobsang", "7", "12"]], "first_row": 4, "first_col": 1, "faults": [[1, "age"], [2, null]]}
{"rows": [["Adm. No", "name"], ["118", ""]], "first_row": 1, "first_col": 2, "faults": [[0, "name"]]}

Output
["C7", "8:8"]
["C2"]
```

The part begins at row 4 with the header. Row 5 is Asha, row 6 is empty and row 7 is Imran, who is record 1. His age is in the third column, so the cell is `C7`. The fault of a whole row gives `8:8`.

## Understand The Problem

- `first_row` belongs to the first line of `rows`, even when that line is empty.
- A column without a heading still has a letter.
- Records count from 0 after the header.

> **Note:** Clerks often have a filter switched on. The row numbers stay true under a filter, but a count of visible lines does not.

## Coming Up With The Solution

### Example 1: a sheet that begins at `B2`

Row 2 is the header with `name` and `age`, row 3 is empty, row 4 is a child. Record 0 is row 4. `age` is column 2 + 1 = 3, which is `C`. The answer is `C4`.

**Why this example?** One empty line and one unused column are enough to make a simple count wrong in both directions.

### Brute force

For each fault begin again at the top line and count the lines with content until the record comes. It is right, but forty faults read the sheet forty times.

### Optimal

Number the lines first, then drop the empty ones, and keep pairs of row number and cells. Make a dict from each heading to its column number. Each fault is then two lookups. For the letters take 1 off, divide by 26, use the remainder as a letter, and go on with the quotient.

## Writing The Solution

Read the input, call `cell_names`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s + f) per case for s cells and f faults and the extra space is O(s).

Common mistake: Adding a fixed number to the record's index. It works on your own clean test file and is wrong after the first empty line.

**Give each line its number before you throw any line away.**
