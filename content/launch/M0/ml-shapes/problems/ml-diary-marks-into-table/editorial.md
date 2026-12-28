## Problem

**Put a line of marks, written child by child, into a table with one row for each subject.**

```text
Input               Output
1                   2 3
6 2                 35 42 27
35 90 42 81 27 66   90 81 66
```

The line cut after every 2 marks is (35, 90), (42, 81), (27, 66). The first marks make row 0 and the second marks make row 1.

## Understand The Problem

- `subjects` tells how many marks belong to one child.
- `-1` means: work this size out from the rest.
- The answer has shape `(subjects, children)`, not the other way round.

> **Note:** NumPy raises no error for the wrong cut. Both cuts give the asked shape, so only looking at the numbers finds the fault.

## Coming Up With The Solution

### Example 1: two children, three subjects

The line is 7 8 9 4 5 6 and there are 3 subjects. One row for each child gives (7, 8, 9) and (4, 5, 6). Turned over, the rows are (7, 4), (8, 5), (9, 6). Subject 0 holds 7 and 4, the first mark of both children.

**Why this example?** It is small enough to check each number by eye, and the two sizes differ, so a missing turn shows.

### Brute force

Go through the line and add each mark to the list of its subject. It is right, but a Python loop touches the marks one at a time.

### Optimal

Reshape pours numbers in reading order, so its rows must be the groups that stand together in the line: the children. Reshape to `(-1, subjects)`, then transpose to swap the two axes.

## Writing The Solution

Read the input, call `diary_to_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Reshaping at once to `(subjects, -1)`. Row 0 then holds the first few marks of the line, which belong to different subjects.

**Reshape cuts, transpose turns; first cut the way the line was written.**
