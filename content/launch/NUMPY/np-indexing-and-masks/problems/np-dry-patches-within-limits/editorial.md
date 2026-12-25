## Problem

**How do you force one rectangle of a grid into a range, and report how many cells changed?**

```text
Input               Output
1                   2
2 3 1 2 2 3 30 60   40 30 50
40 10 50            45 60 55
45 70 55
```

The plot is columns 2 and 3 of both rows. It holds 10, 50, 70 and 55; only 10 and 70 are outside 30 to 60, so two cells change.

## Understand The Problem

- Rows and columns are counted from `1` and both ends belong to the plot.
- A cell equal to `lo` or `hi` is already fine and is not counted.

> **Note:** the function must change the array it was given.

## Coming Up With The Solution

### Example 1: a narrow plot

Take the row `[2, 8, 5, 9]` with the plot over columns 2 to 4, `lo = 5` and `hi = 8`. The plot is `[8, 5, 9]`. Only 9 is out of range, so one cell changes. The row becomes `[2, 8, 5, 8]`; the 2 outside the plot stays.

**Why this example?** it has values sitting exactly on the limits and a low value outside the plot.

### Brute force

Two loops over the rows and columns of the plot, with an `if` for low and another for high, and a counter. It is correct; NumPy can do the same work without Python loops.

### Optimal

`field[r1 - 1:r2, c1 - 1:c2]` is a basic slice, so it is a view: writing into it writes into `field`. First build the mask `(plot < lo) | (plot > hi)` and count its `True` cells; after clipping this information is gone. Then call `np.clip(plot, lo, hi, out=plot)`, or write `plot[:] = np.clip(plot, lo, hi)`. Both put the result into the same memory.

## Writing The Solution

Read the input, call `settle_plot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h * w) and the extra space is O(h * w).

Common mistake: writing `plot = np.clip(plot, lo, hi)`, which only moves the name to a new array and leaves the field as it was.

**Writing into a view changes the original; rebinding the name of a view changes nothing.**
