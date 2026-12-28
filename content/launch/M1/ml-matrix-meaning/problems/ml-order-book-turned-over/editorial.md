## Problem

**Swap the rows and columns of a table and say if the result is the very same table.**

```text
Input   Output
1       different
2 3     4 2
4 0 1   0 5
2 5 3   1 3
```

The first row, 4 0 1, stands as the first column of the answer. A table of 2 rows cannot equal one of 3 rows, so the word is `different`.

## Understand The Problem

- The turned table has `k` rows and `m` columns.
- `same` needs the same shape and the same number in every cell.
- A table of one cell is always `same`.

> **Note:** A table that equals its transpose is called symmetric. Tables of distances between towns are like this, because the way there is as long as the way back.

## Coming Up With The Solution

### Example 1: a book with two customers

The book is 1 2 in the first row and 3 4 in the second. The 1 and the 4 stay where they are, because their row and column numbers are equal. The 2 and the 3 swap. The turned rows are 1 3 and 2 4, so the word is `different`.

**Why this example?** It shows that the diagonal never moves and that only pairs across it matter.

### Brute force

Two loops copy each cell from row i, column j to row j, column i. Two more loops compare. This is right, but Python touches the cells one at a time.

### Optimal

`book.T` swaps the two axes without moving any number in memory. `np.array_equal` first compares the shapes and only then the cells, so it never stops with an error on a table that is not square.

## Writing The Solution

Read the input, call `turn_over`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m k) and the extra space is O(m k).

Common mistake: Using `reshape`. It gives the right shape, but the numbers stay in reading order and land in wrong cells. The other trap is `book == book.T` on a single row: NumPy stretches both to a square and may answer that they are equal.

**Turning over swaps the row and column number of every cell; changing the shape does not.**
