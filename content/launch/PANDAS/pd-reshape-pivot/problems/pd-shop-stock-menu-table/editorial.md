## Problem

**How do you build a counter by sweet board of total boxes that follows the menu?**

```text
Input           Output
1               2
3 2             gate 2 0
barfi ladoo     north 5 4
north ladoo 4
gate barfi 2
north barfi 5
```

Three bill lines name two counters. `gate` has no ladoo line, so that cell is filled with 0.

## Understand The Problem

- A row of the board is a counter that has at least one bill.
- The columns come from the menu, not from the bills.

> **Note:** several lines can fall into one cell, and they must be added.

## Coming Up With The Solution

### Example 1: a sweet nobody bought

Take the menu halwa, peda and two lines: counter `a` sells 3 peda, then 2 more peda. The pivot table sees one counter and one sweet, so it has one cell, `5`. It has no halwa column at all. Reindexing with the menu adds halwa, filled with 0, and puts it first, giving `a 0 5`.

**Why this example?** it shows that the fill value of the pivot table cannot create a column that no line mentions.

### Brute force

A dictionary of totals keyed by counter and sweet, printed against the menu, is correct and fast. In pandas the same work is a pivot table, so there is no need to loop.

### Optimal

`pivot_table(index="counter", columns="sweet", values="boxes", aggfunc="sum", fill_value=0)` groups the lines by both keys, adds each group and lays the totals out as a table. `fill_value` covers a counter and sweet pair with no line. Then `reindex(columns=menu, fill_value=0)` adds the unsold sweets and fixes the order.

## Writing The Solution

Read the input, call `sales_board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + c m) and the extra space is O(n + c m).

Common mistake: leaving out `aggfunc`, which gives the average bill size in each cell instead of the total.

**A pivot table shows only what the data holds; reindex to show what the board needs.**
