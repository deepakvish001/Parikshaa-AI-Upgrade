## Problem

**Which call gives a table with ones exactly where the night number is the student number plus `shift`?**

```text
Input    Output
2        1 0 0 0
3 4 0    0 1 0 0
3 3 -1   0 0 1 0
         1
         0 0 0
         1 0 0
         0 1 0
         1
```

In the first case the ones are at rows and columns `(0,0)`, `(1,1)` and `(2,2)`. There are four nights, so night `3` has nobody and the last line is `1`.

## Understand The Problem

- Rows are students and columns are nights, so the table need not be square.
- A large shift pushes the whole line off the table and leaves only zeros.

> **Note:** `np.eye` gives floats unless you ask for another dtype.

## Coming Up With The Solution

### Example 1: a chart shifted to the left

Take `4` students, `3` nights and `shift` `-2`. Student `0` would need night `-2` and student `1` night `-1`, which do not exist. Student `2` takes night `0` and student `3` takes night `1`. Night `2` stays free, so one night is empty.

**Why this example?** it shows rows that get nothing and a column that gets nothing at the same time.

### Brute force

Two nested loops visit every box and write `1` when column minus row equals `shift`. This is correct and easy to read, but NumPy has a ready builder for it.

### Optimal

`np.eye(students, nights, k=shift, dtype=np.int64)` takes the number of rows, the number of columns and the diagonal. The diagonal `k` holds the boxes where column minus row is `k`, which is the rule of this chart word for word. A positive `k` moves the ones to later nights and a negative one to later students. Asking for `int64` avoids a table of `1.` and `0.`.

## Writing The Solution

Read the input, call `duty_chart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(students * nights) per case and the extra space is O(students * nights).

Common mistake: giving `-shift`, which mirrors the chart, or building a square table and cutting it, which loses duties when there are more nights than students.

**In `np.eye`, `k` is column minus row.**
