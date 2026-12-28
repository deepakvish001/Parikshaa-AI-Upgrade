## Problem

**Do the hard work on the table once, keep it in three parts, and use these parts for the readings of every day.**

```text
Input   Output
1       1 0 2
3 2     2.000000 4.000000 2.000000
1 3 2   0.500000 1.000000 1.000000
2 4 2   0.500000 -1.000000 3.000000
1 1 3   1.000000 2.000000
6 1     1.000000 -1.000000
8 2     1.000000 1.000000
5 4
```

Row 1 leads because 2 is the largest first number. In the next column the sizes tie, so the upper row stays, and the order is 1, 0, 2.

## Understand The Problem

- `order[i]` names the old row that now stands at place `i`.
- `L` holds the multipliers, `U` holds what is left of the rows.
- No multiplier is larger than 1 in size, because the largest number leads.

> **Note:** Libraries keep both parts in one table, as our output does: the ones of `L` need no place.

## Coming Up With The Solution

### Example 1: two marks, one day

Rows 1, 3 and 2, 4 with readings 5 and 6. Row 1 leads, so the order is 1, 0. Half of 2, 4 comes off 1, 3: `U` is 2, 4 and 0, 1, and `L` keeps 0.5. The readings in the new order are 6, 5. Down: 5 minus 3 is 2. Up: the second shift is 2, the first is (6 minus 8) / 2, so minus 1.

**Why this example?** It shows the order, the walk down and the walk up with whole numbers.

### Brute force

Start from the whole table every day. For 150 marks and 180 days that repeats the same column work 180 times.

### Optimal

Clear the columns as usual, but write each multiplier where its zero would stand. A swap moves the whole row, with the multipliers in it. For the days, take the rows of `B` by `order`, walk down with `L` and up with `U`, all days in one array.

## Writing The Solution

Read the input, call `split`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3 + k n^2) and the extra space is O(n^2 + n k).

Common mistake: Swapping only the part of the rows that is not cleared yet. The product of `L` and `U` is then no longer the reordered table.

**Write down the work you did, and you never have to do it again.**
