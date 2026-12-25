## Problem

**How do you rename columns from a dictionary and then remove the unwanted ones?**

```text
Input                        Output
1                            roll,name,marks
2 2 1                        1 Asha 45
stu_name name                2 Ravi 38
score marks
remark
roll,stu_name,score,remark
1,Asha,45,Good
2,Ravi,38,Fair
```

Two headings are changed to the office names, and the remark column is thrown away. The rows keep their values and their order.

## Understand The Problem

- All renames happen together.
- The drop list speaks about names after renaming.
- Names that do not exist are ignored in both lists.

> **Note:** swapping two names moves only the headings, never the values.

## Coming Up With The Solution

### Example 1: a column renamed and then dropped

A table has `name` and `sec`, the pair is `sec house` and the drop list is `house`. Renaming gives `name` and `house`. Dropping `house` leaves `name` only. Had we dropped first, there would have been no `house` yet, and the column would have stayed.

**Why this example?** it shows that the order of the two steps matters.

### Brute force

Make the new heading with a dictionary lookup for each old name, note the positions that are not dropped, and print only those positions of every row. It works in one pass, but you carry the positions around by hand.

### Optimal

`df.rename(columns=renames)` changes all listed headings at once and skips names it cannot find, which is exactly the rule. It returns a new table. On that table call `drop(columns=drops, errors="ignore")`; without `errors="ignore"` a missing name raises an error. Chaining the two calls keeps the order right and needs no loop over the rows.

## Writing The Solution

Read the input, call `tidy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * c) and the extra space is O(n * c).

Common mistake: writing `df.rename(renames)` without `columns=`. The dictionary is then applied to the row labels, and because no row label matches, nothing visibly happens.

**Name the axis when you rename, and drop only after the names are final.**
