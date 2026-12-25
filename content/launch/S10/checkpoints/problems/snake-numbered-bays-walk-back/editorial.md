## Problem

**For each walk find the fewest steps between two bays of the snake numbered lot.**

```text
Input   Output
5 3     5
2 9     2
7 9     0
4 4
```

With `w = 5`, bay 2 is in row 1, column 2, and bay 9 is in row 2, column 2. He walks 2 steps to the left path, 1 step down and 2 steps back, which is 5.

## Understand The Problem

- `x` and `y` are bay numbers, not columns.
- The side paths are columns `0` and `w + 1`, and only there can he change rows.
- Two bays in one row are joined directly.

> **Note:** Every row has the same length, so the row and column come from one division.

## Coming Up With The Solution

### Example 1: a walk through the right path

Take w = 3, from bay 3 to bay 4. Bay 3 is in row 1, column 3, and bay 4 is in row 2, column 3, since row 2 runs backwards. He goes 1 step right, 1 down and 1 left: 3 steps.

**Why this example?** It shows both the reversed row and the choice of the right path.

### Brute force

Draw the lot as a grid and search from the start. The bay numbers go up to 10^9, so the grid is far too big.

### Optimal

The row is (x - 1) divided by w and the place is the remainder. In odd rows, counted from 0, the column is w minus the place, otherwise the place plus 1. Same row: the answer is the difference of columns. Else the rows always cost their difference, and the sideways steps are the smaller of c1 + c2 and 2(w + 1) - c1 - c2.

## Writing The Solution

Read the input, call `walkSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:snake-numbered-bays-walk-back-run]]

The time complexity is O(q) and the extra space is O(1).

Common mistake: forgetting that every second row runs backwards, or going to a side path inside one row.

**Turn numbers into coordinates first, then the walk is a few additions.**
