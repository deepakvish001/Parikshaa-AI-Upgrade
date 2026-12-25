## Problem

**How do you build the yes-or-no table of every child against every ride?**

```text
Input     Output
1         10
2 2       01
110 130
100 120
125 140
```

In sample 1 ride 0 takes 100 to 125 cm and ride 1 takes 120 to 140 cm. The child of 110 cm gets `10`, and the child of 130 cm gets `01`.

## Understand The Problem

- Rows stand for children and columns for rides.
- Both limits belong to the allowed range.

> **Note:** two 1-D arrays of different lengths cannot be compared directly.

## Coming Up With The Solution

### Example 1: three children and two rides

Take heights 100, 120, 140 and limits `low = [110, 90]`, `high = [150, 120]`. The column of heights has shape `(3, 1)`. Comparing it with `low` of shape `(2,)` gives a `(3, 2)` table. The same happens with `high`. The child of 100 cm fails the first ride and passes the second, so its row is `01`.

**Why this example?** one new axis turns three separate children into three rows that each meet all the limits.

### Brute force

Two loops, one over children and one over rides, test `low[j] <= h <= high[j]`. It is easy to read and slow to run, and it fills the table one cell at a time.

### Optimal

Write `h = height[:, np.newaxis]`. Then `h >= low` is the table for the lower limit and `h <= high` the table for the upper limit. Join them with `&`, which works cell by cell. The word `and` does not work on arrays.

## Writing The Solution

Read the input, call `ride_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * m * n) and the extra space is O(m * n).

Common mistake: putting the new axis on the limits instead of the heights. The table comes out turned, with shape `(n, m)`.

**The array that gets the column shape decides what the rows mean.**
