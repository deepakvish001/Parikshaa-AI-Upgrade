## Problem

**We get a grid with `n` rows and `m` columns. We must return the sum of every column, `m` numbers on one line, from a function `columnTotals(g)`.**

```text
Input                Output
3 2                  10 9
4 7
1 0
5 2
```

Column 0 is `4 + 1 + 5 = 10`. Column 1 is `7 + 0 + 2 = 9`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and `m`, then `n` lines of `m` numbers. The input comes **row by row**, but we need answers **column by column**.
- We must **return `m` numbers**, one for each house. This is important: the answer has `m` numbers, not `n`.
- Box `c` of the answer is the **sum of column `c`**: the cells `g[0][c]`, `g[1][c]`, ..., `g[n - 1][c]`.
- Points can be **negative**, so a total can be negative or 0.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> columnTotals(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<int> totals(m, 0);
    // fill totals[c] for every column c
    return totals;
}
```

We don't know the loops yet. But we know what goes in (the grid `g`), what comes out (an array `totals` of size `m`), and that every box starts at 0.

### Questions about the grid

- Can the grid be empty? **No**. There is at least 1 row and 1 column.
- How big can it be? **Up to 500 rows and 500 columns, and at most 10^5 cells.**
- Is it always square? **No**. This matters a lot here, as we will see.

### Questions about the numbers

- Can a number be negative? **Yes**. A penalty is negative.
- How big is one number? **From -10^6 to 10^6.**
- Do we need 64-bit totals? **No**. A column has at most 500 cells, so a total stays between -5·10^8 and 5·10^8, inside a 32-bit `int`.

### Questions about the output

- One line, `m` numbers, single spaces, from column 0 to column `m - 1`. The harness does this for us.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 2
4 7
1 0          ->  10 9
5 2
```

**Why this example?** It has 3 rows but only 2 columns. A code that adds up rows prints 3 numbers here, and a code that mixes the two indexes walks off the grid.

```text
2 2
1 2
3 4          ->  4 6
```

**Why this example?** It is square, so no index goes out of range. The row sums are `3 7` and the column sums are `4 6`, so we can still tell rows and columns apart.

```text
4 1
1
2
3            ->  10
4
```

**Why this example?** One column only, so the whole answer is one number. Every cell of the grid goes into it.

We will use the first example for our hand run: it is small, and its shape is not square, which is where the bugs hide.

Some observations:

- A column total keeps the **column index `c` fixed** and moves the **row index `r`** from 0 to `n - 1`.
- The cell is always written **`g[r][c]`**, row first. Only the order of the loops changes, never the order of the indexes.
- Every cell belongs to exactly one column, so every cell is added once.

### Brute force

The most direct idea: for each column `c`, walk over every cell of the grid and keep only the cells whose column is `c`.

```python
for c in range(m):
    total = 0
    for col, value in cells:
        if col == c:
            total += value
    answer.append(str(total))
```

This is correct. But each of the `m` columns walks all `n · m` cells, so it does `m · n · m` steps. For a 180 × 500 grid that is 4.5·10^7 checks. We already know exactly which cells are in column `c`, so let's go straight to them.

### Optimal

This is the **column sum** pattern from the lesson: the column loop is outside, the row loop is inside.

```python
def column_totals(g):
    n = len(g)
    m = len(g[0])
    totals = [0] * m
    for c in range(m):
        for r in range(n):
            totals[c] += g[r][c]
    return totals
```

Let's run it by hand on the first example, where `n = 3` and `m = 2`, starting from column 0:

- `c = 0`. `r = 0`: `totals[0] = 0 + 4 = 4`. `r = 1`: `4 + 1 = 5`. `r = 2`: `5 + 5 = 10`.
- `c = 1`. `r = 0`: `totals[1] = 0 + 7 = 7`. `r = 1`: `7 + 0 = 7`. `r = 2`: `7 + 2 = 9`.

The answer is `10 9`, which matches.

A wrong turn worth seeing: after writing the loops as `for c` outside and `for r` inside, it feels natural to write `g[c][r]`, "outer index first". On our example the first step is `g[0][0] = 4`, fine, but then comes `g[0][1] = 7` and then `g[0][2]`, and row 0 has no column 2. Java stops with `ArrayIndexOutOfBoundsException`; C++ reads garbage. **Lesson: the cell is always `g[row][column]`. Changing the loop order never changes the index order.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `totals` have `m` boxes, one per column? Yes.
- Is the column loop outside, running to `m`, and the row loop inside, running to `n`? Yes.
- Is the cell written `g[r][c]`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: which column is fixed, which row is read, and how each total grows.

[[visual:column-totals-dry-run]]

### What is the time complexity?

Each of the `n · m` cells is added once, so the time complexity is `O(n · m)`, the same as reading the grid.

### What is the space complexity?

`O(m)` extra for the array `totals`.

### Interesting observations

- The loops can also go the other way: `r` outside, `c` inside, still with `totals[c] += g[r][c]`. Every cell still goes to its own column. This order follows the input, and on big grids it is often faster because it reads memory row by row.
- A row sum and a column sum differ only in which index is fixed. That one choice decides whether the answer has `n` or `m` numbers.
- Square grids hide index bugs: nothing goes out of range. Always test a grid with `n ≠ m`.

### Common mistakes

- Copying the row-sum loops, which prints `n` row totals.
- Writing `g[c][r]`, which leaves the grid when `n ≠ m` and adds up rows when the grid is square.
- Making `totals` of size `n` instead of `m`.

### Edge cases our tests check

A single cell, a single row, a single column, a square grid, a symmetric grid, columns that add up to 0, every cell at `10^6` or at `-10^6`, and very wide and very tall grids.

### Interview follow-ups

- "Which house won?" Find the biggest value in `totals` and its column.
- "Print both the row sums and the column sums." One pass is enough: add `g[r][c]` to `rowSum[r]` and to `colSum[c]` together.

**Reflection links a new idea to an old one: a column is an array that runs down the grid, and only the fixed index tells us which array we are adding.**
