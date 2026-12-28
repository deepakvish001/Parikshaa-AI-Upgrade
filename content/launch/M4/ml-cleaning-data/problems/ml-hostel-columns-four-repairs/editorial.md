## Problem

**Repair each column by its own word, after the rows without a needed fact are gone.**

```text
Input                   Output
2                       4 5
5 4                     1.000000 10.000000 100.000000 0.000000 1.000000
drop mean median flag   2.000000 20.000000 260.000000 4.000000 0.000000
1 10 100 nan            3.000000 20.000000 260.000000 0.000000 0.000000
nan 90 500 3            4.000000 30.000000 600.000000 0.000000 1.000000
2 nan 260 4             0 3
3 20 nan 0
4 30 600 nan
2 2
drop flag
nan 1
nan 2
```

Row 2 leaves because its `drop` cell is a gap. Its 90 and 500 leave with it, so the fills are 20 and 260, and rows 1 and 5 get the flag.

## Understand The Problem

- A gap in another column never removes a row.
- Fill values come from the rows that are left.
- A flag column is 1 at a gap and 0 at a real value, also at a real 0.

> **Note:** Each repair has a price. Dropping loses students, a mean is pulled by one huge bill, a median is not, and a flag keeps the fact that the value was unknown.

## Coming Up With The Solution

### Example 1: four students

Words `drop`, `mean`. Rows (1, 6), (`nan`, 30), (2, `nan`), (3, 8). The second row leaves. The average of 6 and 8 is 7, so the table is (1, 6), (2, 7), (3, 8).

**Why this example?** With the row that left, the average would be 44 / 3 = 14.67, so a wrong order shows at once.

### Brute force

Collect every column's present values in a list, sort it and fill. For 40,000 cells this passes; the work is only longer to write.

### Optimal

Make one mask of the gaps in the `drop` columns, join it over each row, and keep the other rows. Mark the gaps of the new table once and keep these marks. Then give every column its fill value, or 0 when nothing is present, and write it at the marks. Last, put the marks of the `flag` columns at the right end.

## Writing The Solution

Read the input, call `repair_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · c · log n) and the extra space is O(n · c).

Common mistake: Marking the gaps again after filling. By then there are none, and every flag is 0.

**Drop first, measure second, fill third, and save the marks before you fill.**
