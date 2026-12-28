## Problem

**Make a table with the road distance from every home to every stop.**

```text
Input   Output
1       2 3
2 3     3.00 6.00 2.00
0 0     5.00 4.00 6.00
3 -1
1 2
3 3
-2 0
```

Home 0 stands at (0, 0), so its row is just the size of each stop's `x` plus the size of its `y`: 3, 6 and 2.

## Understand The Problem

- One row of the table belongs to one home, one column to one stop.
- The gap in `x` and the gap in `y` are both counted as positive.
- The table has `n` rows and `m` columns, also when one of them is 1.

> **Note:** Pairwise tables come back all through machine learning: which photo is like which, which word looks at which.

## Coming Up With The Solution

### Example 1: two homes and two stops on one road

Homes at x = 1 and 6, stops at x = 4 and 9, all with the same y. Write the homes as a column. Row 1 is 1 - 4 = -3 and 1 - 9 = -8; row 2 is 6 - 4 = 2 and 6 - 9 = -3. Without the minus signs the table is 3, 8 and 2, 3.

**Why this example?** With one coordinate you can see the stretching: the column fills sideways, the row fills downwards.

### Brute force

Two loops over homes and stops. It is right, and it does one small sum at a time in Python, which is slow for big tables.

### Optimal

NumPy compares shapes from the right, and a size of 1 is stretched. So `(n, 1, 2)` against `(1, m, 2)` gives `(n, m, 2)`: the two gaps of every pair. Take absolute values, then add over the last axis.

## Writing The Solution

Read the input, call `walk_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * m) and the extra space is O(n * m).

Common mistake: Adding the gaps before dropping the minus signs. A gap of 3 and a gap of -3 then give 0 km instead of 6.

**A new axis of size 1 turns "each with its own partner" into "each with everyone".**
