## Problem

**Keep the first copy of every different row and leave the order as it was.**

```text
Input     Output
2         3
5 3       107 7 2
107 7 2   102 7 2
102 7 2   107 7 3
107 7 2   2
107 7 3   9
102 7 2   4
3 1
9
4
9
```

Rows 3 and 5 are full copies of rows 1 and 2. Row 4 has the same bill and item but other pieces, so it stays, and three rows are left.

## Understand The Problem

- Rows are the same only when all `c` columns agree.
- The answer is again a 2-D array with `c` columns.
- Copies need not stand next to each other.

> **Note:** Before you delete rows in real work, ask whether a row can honestly repeat. Two equal sales without a bill number may be two customers, not one mistake.

## Coming Up With The Solution

### Example 1: an evening with four entries

Rows (8, 1), (3, 1), (8, 1), (3, 2). The kinds come first at rows 0, 1 and 3. Sorted by value they would be (3, 1), (3, 2), (8, 1), at rows 1, 3 and 0. Put in rising order, 0, 1, 3 gives (8, 1), (3, 1), (3, 2).

**Why this example?** The first row is not the smallest one, so an answer left in sorted order is seen to be wrong.

### Brute force

Compare every row with all rows kept so far. With 20,000 different rows that is about 200 million comparisons of rows, far too slow in plain Python.

### Optimal

Sorting whole rows brings equal ones together, so one look at neighbours finds each kind. `np.unique` does this for rows when `axis=0` is given, and also returns the place where each kind came first. Sort these places and pick the rows with them.

## Writing The Solution

Read the input, call `keep_first`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · c · log n) and the extra space is O(n · c).

Common mistake: Forgetting `axis=0`. Then the table is flattened and single numbers are compared, not rows.

**Find first places, sort the places, then pick: this keeps the order of any table.**
