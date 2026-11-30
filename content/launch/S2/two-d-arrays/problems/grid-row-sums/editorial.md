## Problem

**We get a grid with `n` rows and `m` columns. We must return the sum of every row, one number per row, from a function `rowSums(g)`.**

```text
Input                Output
2 4                  7
3 -1 4 1             18
5 9 -2 6
```

Row 0 is `3 - 1 + 4 + 1 = 7`. Row 1 is `5 + 9 - 2 + 6 = 18`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and `m`, then `n` lines of `m` numbers. **Line `r` is row `r`**, so the input already comes row by row.
- We must **return `n` numbers**, one for each row. We do not print inside the function; the harness prints.
- Box `r` of the answer is the **sum of row `r` only**. A row must not borrow anything from the rows above it.
- The numbers can be **negative**, so a sum can be negative or 0.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> rowSums(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<int> sums(n, 0);
    // fill sums[r] for every row r
    return sums;
}
```

We don't know the loops yet. But we know what goes in (the grid `g`), what comes out (an array `sums` of size `n`), and how to get `n` and `m` back from the grid itself.

### Questions about the grid

- Can the grid be empty? **No**. There is at least 1 row and 1 column.
- How big can it be? **Up to 500 rows and 500 columns, and at most 10^5 cells.**
- Is it always square? **No**. `n` and `m` can be different.

### Questions about the numbers

- Can a number be negative? **Yes**. A loss is a negative profit.
- How big is one number? **From -10^6 to 10^6.**
- Do we need 64-bit sums? **No**. A row has at most 500 cells, so a row sum lies between -5·10^8 and 5·10^8. That fits in a 32-bit `int`, whose limit is about 2.1·10^9.

> **Note:** Always do this little multiplication before you pick `int` or `long long`: the biggest value times the number of values you add. Here it is 500 times 10^6, which is safe.

### Questions about the output

- `n` lines, one sum per line, rows in order from row 0. The harness does this for us.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2 4
3 -1 4 1     ->  7
5 9 -2 6     ->  18
```

**Why this example?** It has a negative number, two rows, and more columns than rows. A code that mixes up `n` and `m` fails here.

```text
1 1
7            ->  7
```

**Why this example?** One cell only. The row sum is the cell itself. It checks that our loops run at least once.

```text
2 3
5 -5 0       ->  0
-3 3 0       ->  0
```

**Why this example?** Both rows add up to 0. If the second row wrongly keeps the total of the first row, we still see 0 here, so this example alone cannot catch that bug. We need rows with non-zero sums too.

We will use the first example for our hand run: two rows are enough to see what happens when a new row starts.

Some observations:

- A row sum keeps the **row index `r` fixed** and moves the **column index `c`** from 0 to `m - 1`.
- Every cell belongs to exactly one row. So every cell is added exactly once.
- When we move to the next row, the total must **start again from 0**.

### Brute force

The most direct idea: for each row `r`, walk over every cell of the grid and keep only the cells whose row is `r`.

```python
for r in range(n):
    total = 0
    for row, value in cells:
        if row == r:
            total += value
    print(total)
```

This is correct. But for each of the `n` rows it walks all `n · m` cells, so it does `n · n · m` steps. For a 500 × 200 grid that is 5·10^7 checks. We can do much better, because we already know where row `r` is: it is `g[r]`.

### Optimal

We fix the row and walk only its columns. This is the **row sum** pattern from the lesson: the row loop is outside, the column loop is inside.

```python
def row_sums(g):
    n = len(g)
    m = len(g[0])
    sums = [0] * n
    for r in range(n):
        total = 0
        for c in range(m):
            total += g[r][c]
        sums[r] = total
    return sums
```

Let's run it by hand on the first example, where `n = 2` and `m = 4`, starting from row 0:

- `r = 0`, `total = 0`. `c = 0`: `total = 0 + 3 = 3`. `c = 1`: `total = 3 + (-1) = 2`. `c = 2`: `total = 2 + 4 = 6`. `c = 3`: `total = 6 + 1 = 7`. So `sums[0] = 7`.
- `r = 1`, `total = 0` again. `c = 0`: `5`. `c = 1`: `14`. `c = 2`: `12`. `c = 3`: `18`. So `sums[1] = 18`.

The answer is `7` and `18`, which matches.

A wrong turn worth seeing: many people write `total = 0` once, at the top, before the `r` loop. On our example row 0 still gives `7`, but row 1 starts from `7` instead of 0 and ends at `25`. The output becomes `7` and `25`: a **running total**, not a row sum. **Lesson: a value that belongs to one row is set to 0 inside the row loop, right before the column loop.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the row loop outside and the column loop inside? Yes.
- Is `total = 0` inside the row loop? Yes, right before the column loop.
- Does the column loop stop at `m`, not at `n`? Yes.
- Do we store `total` in `sums[r]` after the column loop ends? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, cell by cell: how `total` grows along a row, and how it starts again for the next row.

[[visual:row-sums-dry-run]]

### What is the time complexity?

Each of the `n · m` cells is added once, so the time complexity is `O(n · m)`. Reading the grid is also `O(n · m)`, so we cannot do better.

### What is the space complexity?

`O(n)` extra for the array `sums`. The grid itself is the input.

### Interesting observations

- The place where a variable is set to 0 decides what it counts. Inside the row loop it counts one row; outside it counts everything so far.
- The input order is row by row, the same order as our loops. That is why reading a grid is a loop inside a loop.
- `n` and `m` can be read back from the grid: `g.size()` and `g[0].size()` in C++, `g.length` and `g[0].length` in Java.

### Common mistakes

- Setting `total = 0` before the row loop, which prints running totals.
- Reading `m` before `n`. The numbers are the same, but they are cut into rows of the wrong length. It is correct only when the grid is square.
- Using `n` as the bound of the column loop. It misses cells or steps off the row when `n ≠ m`.

### Edge cases our tests check

A single cell, a single row, a single column, a grid of zeros, rows that add up to 0, every cell at `10^6` or at `-10^6`, square and non-square grids, and grids with 10^5 cells.

### Interview follow-ups

- "Now print the sum of each column." Swap which loop is outside: fix `c`, walk `r`.
- "Print the row with the biggest sum." Keep the best sum and its row while you fill `sums`.

**Reflection links a new idea to an old one: a row of a grid is just an array, and a row sum is the array sum we already know, done once per row.**
