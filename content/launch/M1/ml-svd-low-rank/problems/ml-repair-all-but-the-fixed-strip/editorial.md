## Problem

**Change only the free columns so that the whole table is simple and the weighted damage is smallest.**

```text
Input     Output
2         5.000000 2.000000
3 3 1 2   3.000000 0.000000
1 1 1     0.000000 0.000000
2 5 2     1.000000
0 3 0     5.000000 2.000000
0 0 1     0.000000 0.000000
3 3 1 2   0.000000 1.000000
1 1 16    9.000000
2 5 2
0 3 0
0 0 1
```

The strip covers row 1. One layer is left for the numbers 3 and 1 in rows 2 and 3; it goes to the one whose loss costs more, 9 against 1 and then 9 against 16.

## Understand The Problem

- Equal or mixed strip columns use up fewer layers than there are columns.
- `impossible` depends on the strip alone, not on the right part.
- The care numbers change which directions are at right angles, so they matter for the shadow too.

> **Note:** Repairing all columns and putting the strip back looks close, but the strip is then a stranger to the new columns, and the table can need up to k + r layers.

## Coming Up With The Solution

### Example 1: a strip along one row

The strip is (1, 0), the free columns are (4, 1) and (2, 3), and k is 1. The strip uses the one layer, so the new columns are (4, 0) and (2, 0). The damage is 1 + 9 = 10. With k = 2 nothing has to change.

**Why this example?** The first row costs nothing, although the numbers there are the largest.

### Brute force

Search over all spaces of dimension k that contain the strip. There are endlessly many, so something has to tell which is best.

### Optimal

Scale the rows by the roots of the care. Let V be the space of all columns of the new table. It holds the strip's space F and at most k - r directions W at right angles to F. For a given V the best new column is the shadow of the old one on V. By Pythagoras the damage is what is left of R outside F minus the squares of its shadow on W. So W must catch as much as possible of the rest N, and that is what the first k - r layers of N do. Add them to the shadow on F.

## Writing The Solution

Read the input, call `repair_map`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n · min(m, n)) and the extra space is O(m · n).

Common mistake: Dividing by the care in the end where it was scaled by the root.

**Pay for what is fixed first, then spend what is left on the largest leftovers.**
