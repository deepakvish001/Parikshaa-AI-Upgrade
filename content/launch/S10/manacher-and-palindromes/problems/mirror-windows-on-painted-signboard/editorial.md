## Problem

**Count the rectangles in which every row reads the same both ways.**

```text
Input   Output
2 3     14
aab
aaa
```

In `aab` the mirror pieces are three single letters and `aa`. In `aaa` there are six. Both rows share the pieces `a`, `aa`, `a` and the last single cell, which gives 4 windows of two rows.

## Understand The Problem

- A window picks neighbouring rows and neighbouring columns.
- Only rows are read; columns do not matter.
- A single cell always counts.

> **Note:** There are `h · w` cells, and this product is small, but one side alone can be as long as 200000.

## Coming Up With The Solution

### Example 1: a board with a dent

Take the rows `aaa`, `aba`, `aaa`. At the middle column the rows allow widths 1 and 3, so 2 choices each. At the line between columns 1 and 2 the rows allow 1, 0 and 1 choices, so no window crosses the middle row there.

**Why this example?** One row with a different letter cuts the choices of every window that contains it.

### Brute force

Try all row ranges and column ranges and check each row. This grows with the square of one side and the cube of the other, far too slow.

### Optimal

Every row of a safe window has the same middle line, on a column or between two columns. For one such line, the valid widths of a row are all widths up to its largest one with the same parity, say `v` choices. A stretch of rows has as many choices as its smallest `v`. So each middle line needs the sum of minimums over all stretches. Radii of all rows come from the mirror trick in O(h · w). A stack of increasing values keeps the sum of minimums of the stretches ending at the current row.

## Writing The Solution

Read the input, call `mirrorWindows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mirror-windows-on-painted-sign-run]]

The time complexity is O(h · w) and the extra space is O(h · w).

Common mistake: looking at middle lines on columns only, which loses all windows of even width.

**Fix what all rows share, then only one number per row is left.**
