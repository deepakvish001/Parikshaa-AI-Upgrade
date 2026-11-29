## Problem

**A grid has `r` rows and `c` columns of digits, with r · c ≤ 2 · 10^5. It is given row by row. For each query `i j` (1-based), print the digit in row `i`, column `j`. Store the grid in one flat array.**

```
Input:
2 3
3 1 4
1 5 9
4
1 1
1 3
2 1
2 3

Output:
3
4
1
9
```

Row 1 is 3 1 4 and row 2 is 1 5 9. Cell (1, 1) is 3, cell (1, 3) is 4, cell (2, 1) is 1 and cell (2, 3) is 9.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first. Reading a cell is easy. The real question is where to put the grid.

> **Note:** In an interview, when you see "r · c ≤ 2 · 10^5", ask: "how large can each side be on its own?" The product is small, but one side can still be 2 · 10^5. That decides the layout.

Break the statement into parts:

- **A grid of digits.** Every cell holds a value from 0 to 9.
- **Row by row.** The input lists row 1 from left to right, then row 2, and so on.
- **1-based queries.** Row 1 is the top row and column 1 is the left column.
- **One answer per query.** Each answer is one digit on its own line.

The shape of the solution, before we know it:

```
store(grid)          once
cell(i, j) -> digit  for each query
```

### Questions about the input

- How many cells? **At most 2 · 10^5.** That is small: 2 · 10^5 `int` values take 800 KB.
- How large is one side? **Up to 2 · 10^5.** A grid can be 1 row of 2 · 10^5 cells, or 2 · 10^5 rows of 1 cell, or 447 by 447, or anything in between.
- How many queries? **From 1 to 5 · 10^4.**
- Can the same cell be asked twice? **Yes.** Queries are independent.

### Questions about the output

- One digit per line, `q` lines in all.
- Can a query fall outside the grid? **No.** Every query has 1 ≤ i ≤ r and 1 ≤ j ≤ c.

Now let's think about memory before anything else, because that is the trap. Many people would write a fixed array sized for the largest side: `int a[200001][200001]`. How big is that? 200001 · 200001 is about 4 · 10^10 cells. At 4 bytes each, it is about 1.6 · 10^11 bytes, roughly 150 GB. The memory limit is 256 MB. That array is about 600 times too big, although the grid itself needs less than 1 MB. The program does not even start.

## Coming Up With The Solution

Let's look at how a grid can sit in memory. Memory is one long line of bytes. A grid has two directions. So any 2D grid in memory is really a 1D line, and we only choose the order.

The most common order is **row-major**: row 1 first, then row 2, and so on. It is exactly the order of the input. Let's number the cells of the sample in that order, starting from 0:

```
          col 1   col 2   col 3
row 1:    [0]=3   [1]=1   [2]=4
row 2:    [3]=1   [4]=5   [5]=9
```

**Example 1:** cell (2, 3) → position 5 → value 9.

**Why this example?** It is the last cell. If our formula gives 5 here, it covers the whole grid without running off the end.

**Example 2:** cell (2, 1) → position 3 → value 1.

**Why this example?** It is the first cell of the second row. It is where "skip one whole row" first matters.

**Example 3:** a 1 × 5 grid `2 7 1 8 2`, cell (1, 4) → position 3 → value 8.

**Why this example?** There is only one row, so the position is just j − 1. Any formula with the wrong row length still works here, so this example alone would not catch it.

**Example 4:** a 4 × 2 grid with rows `6 0`, `2 2`, `5 9`, `1 3`, cell (3, 2) → position 5 → value 9.

**Why this example?** The grid is taller than wide. Mixing up r and c gives a different position here, as we will see.

Now let's find the rule. To reach cell (i, j) in row-major order:

- First we pass all the rows above row i. There are i − 1 of them, and each has c cells. That is (i − 1) · c cells.
- Then, inside row i, we pass the j − 1 cells to the left of column j.

So the cell has (i − 1) · c + (j − 1) cells before it. Counting from 0, that is its position:

```
idx = (i - 1) * c + (j - 1)
```

Check it on the examples. Example 1: (2 − 1) · 3 + (3 − 1) = 5. Example 2: (2 − 1) · 3 + 0 = 3. Example 3: 0 · 5 + 3 = 3. Example 4: (3 − 1) · 2 + (2 − 1) = 5. All correct.

Observations:

- The formula uses c, the **length of a row**, not r. To skip a row, we skip c cells.
- The positions go from 0 (cell (1, 1)) to (r − 1) · c + (c − 1) = r · c − 1 (cell (r, c)). So an array of exactly r · c values is enough, with no waste.
- Neighbours are easy: the cell to the right is idx + 1, and the cell below is idx + c.

The rule also works backwards. Given a position idx, the row is idx / c + 1 and the column is idx % c + 1. For idx = 5 and c = 3: row 5 / 3 + 1 = 2, column 5 % 3 + 1 = 3. That is cell (2, 3), as expected. For idx = 3: row 3 / 3 + 1 = 2, column 3 % 3 + 1 = 1, cell (2, 1). For idx = 2: row 2 / 3 + 1 = 1, column 2 % 3 + 1 = 3, cell (1, 3). This works because (j − 1) is always between 0 and c − 1, so it is exactly the remainder when we divide by c.

### Brute force

The most natural layout is a list of rows: `vector<vector<int>>` in C++, `int[][]` in Java, a list of lists in Python. Read row by row, then answer `grid[i - 1][j - 1]`.

This is correct, and each query is O(1). It even fits in memory here. But let's count what it really costs, because it is not one block of r · c values.

- In C++, each row is a separate `vector`. The `vector` object itself takes 24 bytes, and each row's values are a separate heap block, which costs some bytes of bookkeeping too. With r = 2 · 10^5 rows of 1 cell, the 4 bytes of data per row come with about 40 to 50 bytes of extra cost. That is around 10 MB for a grid whose data is 800 KB.
- In Java, `new int[r][c]` makes r separate array objects. Each one has a header of about 16 bytes, and the outer array holds a reference to each. With r = 2 · 10^5 and c = 1, that is about 5 MB for the same 800 KB of data.
- In Python, each row is a list object of about 56 bytes, plus 8 bytes per element for the pointers.

So the list of rows works, but on thin, tall grids most of its memory is overhead. On a wide grid of 1 row and 2 · 10^5 columns, the overhead is a single row's bookkeeping, a few dozen bytes. The cost depends on the number of rows, not the number of cells. That is a useful rule to remember for any array of arrays. It also spreads the rows around the heap, so walking the grid jumps around in memory. We keep it as the brute force: it is plainly correct, and we use it to check the flat version.

> **Note:** A 2D array of arrays is not one rectangle in memory. It is an array of pointers to rows. That costs a little per row, which only matters when there are very many rows.

### Optimal

Store the whole grid in one flat array of r · c values, in the order it is read. Answer each query with the formula:

```
read r, c
flat = array of r * c values, filled in input order
for each query (i, j):
    print flat[(i - 1) * c + (j - 1)]
```

Reading takes O(r · c), and each query takes O(1). The memory is exactly r · c values: 800 KB as `int`, or 200 KB as `char` or `byte`, since every value is a single digit. And the array is sized at run time from r and c, so it lives on the heap: a `vector` in C++, `new int[]` in Java.

Now the tempting wrong turn. You remember "row times something plus column", and you write `(i - 1) * r + (j - 1)`. It passes the sample if you only test square grids. **But this gives the wrong answer!** Take Example 4, the 4 × 2 grid, and cell (3, 2). The right position is (3 − 1) · 2 + 1 = 5, value 9. With r instead of c we get (3 − 1) · 4 + 1 = 9, and the array has only 8 cells. In Python this raises `IndexError`, and in C++ it reads memory outside the array. On a wide grid it is quieter and worse: in the 2 × 3 sample, cell (2, 1) gives (2 − 1) · 2 + 0 = 2, which is cell (1, 3), so the program prints 4 instead of 1 and does not crash at all.

Why is this mistake so common? Because `(j - 1) * r + (i - 1)` is a real formula too. It is the **column-major** position: column 1 first, then column 2. Some languages, like Fortran and MATLAB, store grids that way. The bug is mixing the two orders: data stored row by row, read with a formula for column by column. On a square grid the two orders give the same row length, so the bug hides.

> **Note:** Say the formula in words: "skip i − 1 rows, each of length c, then j − 1 more cells". The words tell you to multiply by the row length.

The second trap is the 1-based input. If you write `(i - 1) * c + j`, you forget to turn j into a 0-based column. Every answer is the cell to its right, and in the last column it is the first cell of the next row. The last cell of the grid would be position r · c, one past the end.

The third trap is the fixed 2D array. Some people know the full 2 · 10^5 × 2 · 10^5 array is too big, and guess that "the sides are probably at most 1000". They declare `int a[1001][1001]`. That is 4 MB and compiles fine. It passes every square test. Then a grid of 2 rows and 10^5 columns arrives, and the program writes outside its array: a Runtime Error in Java, and anything at all in C++. The constraint r · c ≤ 2 · 10^5 promises nothing about each side alone.

**Why is row-major also fast?** Memory is read in small blocks called cache lines, usually 64 bytes, which is 16 `int` values. In a flat row-major array, the cells of one row are next to each other. When a program walks a row, every block it loads is fully used. A list of rows keeps each row together too, but the rows themselves can be anywhere on the heap. For this problem the queries are random, so it hardly matters. But in problems that loop over a whole grid many times, the flat layout and the right loop order can make a program several times faster.

## Writing The Solution

Sanity checks first:

- Is the array sized **r · c**, at run time, on the heap (`vector`, `new`), not as a fixed 2D array?
- Is the formula `(i - 1) * c + (j - 1)`, with **c**, the row length?
- Are both `i` and `j` turned into 0-based values?
- Can `(i - 1) * c + (j - 1)` overflow? No: it is at most r · c − 1 < 2 · 10^5, so `int` is fine.
- Is the input read fast? Up to 2 · 10^5 values and 10^5 query numbers: `ios::sync_with_stdio(false)` in C++, a byte reader in Java.
- Is the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code is the same line by line. In C++ the flat array is a `vector<int>`, in Java an `int[]`. Both are on the heap, sized by r · c. The Python reference does not even convert the grid to numbers: it keeps the digit tokens in a flat list and prints the one at the computed position.

> **Note:** `vector<int> flat(r * c)` is one heap block, however the grid is shaped. `vector<vector<int>> grid(r, vector<int>(c))` is r + 1 blocks. Both are correct; the first one is leaner and has no shape to get wrong.

## Testing / Reflection

Let's run the code on the first sample and watch each query turn into a position.

[[visual:flat-grid-dry-run]]

**Time complexity:** O(r · c) to read the grid and O(1) per query, so O(r · c + q) in all.

**Space complexity:** O(r · c) for the flat array, with no extra cost per row.

Interesting observations:

- **The constraint on the product is the hint.** "r · c ≤ 2 · 10^5" is a polite way of saying "do not size the array by the largest side".
- **Square tests hide layout bugs.** When r = c, row length and column length are equal, so a swapped formula still works. Non-square tests, both wide and tall, are the ones that matter.
- **One formula, two directions.** idx = (i − 1) · c + (j − 1) goes from a cell to a position, and (idx / c + 1, idx % c + 1) goes back.

How we tested it:

- The brute force with a list of rows checked every test.
- Grids of 1 × 2 · 10^5 and 2 · 10^5 × 1, and wide and tall grids like 2 × 10^5 and 10^5 × 2, to catch fixed arrays and swapped r and c.
- Queries only in the last column and only in the last row, where off-by-one errors land outside a row or outside the array.
- Square grids too, to show that they do not catch the swap.

Common mistakes:

- Declaring a fixed 2D array sized by a guessed or largest side.
- Multiplying by r instead of c.
- Forgetting to subtract 1 from `j` (or from `i`).
- Building the grid as a list of rows on a very tall grid, and paying for every row.

Related problems in this chapter: `grid-memory-check` (how many bytes a grid needs) and `memory-plan-pick` (choosing a layout that fits).

Interview follow-ups:

- **3D grids.** For a grid of X × Y × Z cells, cell (a, b, d), 0-based, is at (a · Y + b) · Z + d. Each step to the left multiplies by the size of everything to its right.
- **Prefix sums in a flat grid.** Use one array of (r + 1) · (c + 1) values, with position i · (c + 1) + j for the sum of the top-left i × j block. The flat layout works for any 2D table, not only for the input.
- **The four neighbours of a cell.** Right is idx + 1 and left is idx − 1, but only if the cell is not at the edge of its row: check j, not idx. Down is idx + c and up is idx − c. Mixing up the edge checks is the usual bug.
- **Storing the grid column by column.** Then cell (i, j) is at (j − 1) · r + (i − 1). That is useful when a program mostly walks down columns.
- **What if you prefer 1-based positions?** Some people pad the array to (r + 1) · (c + 1) values and use i · (c + 1) + j directly, leaving row 0 and column 0 empty. It costs r + c + 1 unused cells, which is nothing here, and it removes both "− 1" terms. Just remember that the row length is now c + 1, not c.
- **Rotating or transposing the grid.** A transpose of an r × c grid is c × r, so the new row length is r. Write the formula for the new grid with the new row length, and the copy is one loop.

**Revision card:** row-major: idx = (i − 1) · c + (j − 1), with c the row length; back: i = idx / c + 1, j = idx % c + 1; size the array r · c at run time, never by the largest side.

**A grid is a line of memory with a rule. Write the rule in words first: skip whole rows of length c, then the cells before you.**
