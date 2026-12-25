## Problem

**How do you turn a sheet with one column per subject into one row per mark?**

```text
Input           Output
1               4
2 2             meena english 90
english maths   meena maths 0
ravi 70 85      ravi english 70
meena 90 0      ravi maths 85
```

The sheet has two students and two subjects, all filled, so there are four rows. They are ordered by name first and subject second.

## Understand The Problem

- The column headings of the sheet become values of the column `subject`.
- A blank cell is `NaN` and gives no row, while `0` is a mark and stays.

> **Note:** the number of subjects changes from sheet to sheet, so no subject name can be written in the code.

## Coming Up With The Solution

### Example 1: one blank cell

Take students Anu and Bala with subjects maths and art. Anu has `50` and a blank, Bala has `0` and `9`. Melting with `name` fixed gives four rows: Anu maths 50, Bala maths 0, Anu art NaN, Bala art 9. Dropping the missing mark leaves three. Sorting by name and subject gives Anu maths, Bala art, Bala maths.

**Why this example?** it shows that the blank goes but the zero stays, and that the melted order is not the wanted order.

### Brute force

Two loops over the rows and the subjects, keeping every filled cell in a list and sorting it, do the same job. It is correct but long, and at these sizes the pandas methods say it in three lines.

### Optimal

`melt(id_vars="name")` keeps `name` and stacks the other columns on top of each other, writing the old heading into `subject` and the cell into `marks`. It lists all students for the first subject, then all for the second, so a sort by `name` and `subject` is still needed. `dropna(subset=["marks"])` removes only the missed tests.

## Writing The Solution

Read the input, call `long_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s k log(s k)) and the extra space is O(s k).

Common mistake: calling `dropna` on the wide sheet, which throws away a whole student for one missed test.

**Melt moves headings into cells; then you clean and sort the long table.**
