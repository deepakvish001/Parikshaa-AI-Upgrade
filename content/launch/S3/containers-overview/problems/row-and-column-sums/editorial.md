## Problem

**A farm is cut into an `r` × `c` grid of plots, and each plot has a profit or a loss. Print the total of every row, then the total of every column. A total can be far bigger than a 32-bit `int`.**

```
Input:
2 3
1 2 3
4 5 6

Output:
6 15
5 7 9
```

Row 1 is 1 + 2 + 3 = 6 and row 2 is 4 + 5 + 6 = 15. Column 1 is 1 + 4 = 5, column 2 is 2 + 5 = 7, and column 3 is 3 + 6 = 9.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** For any grid problem, ask first "which number is rows and which is columns?" Then ask "how big can one sum get?" Both questions hide a bug in this problem.

Break the statement into parts:

- **The first line is `r c`:** `r` rows, then `c` columns.
- **Then `r` lines**, each with `c` numbers: one row of the farm.
- **Print 2 lines:** the `r` row totals, then the `c` column totals.

The shape of the solution:

```
r x c grid -> r row sums, c column sums
```

### Questions about the input

- How big is the grid? **`r · c ≤ 8 · 10^4`.** It can be 1 row of 80000 plots, or 80000 rows of 1 plot.
- How big is one plot? **−10^9 to 10^9.** One plot fits in `int`.
- How big is one sum? Up to 8 · 10^4 · 10^9 = 8 · 10^13. That needs `long long` in C++ and `long` in Java.

### Questions about the output

- How many numbers? **`r` on the first line and `c` on the second.**

## Coming Up With The Solution

Let's add up some farms by hand.

**Example 1:** the 2 × 3 grid `1 2 3 / 4 5 6` → rows `6 15`, columns `5 7 9`.

**Why this example?** It is not square, so we can see that there are 2 row totals and 3 column totals.

**Example 2:** the 2 × 3 grid `10^9 10^9 10^9 / −10^9 −10^9 −10^9` → rows `3000000000 -3000000000`, columns `0 0 0`.

**Why this example?** 3000000000 is bigger than 2147483647, the largest `int`. A program with `int` sums prints -1294967296 for row 1 and 1294967296 for row 2: wrong in both directions.

**Example 3:** the 3 × 1 grid `−5 / 7 / −2` → rows `-5 7 -2`, column `0`.

**Why this example?** It is 3 rows of 1 plot. A program that reads `c` before `r` thinks it is 1 row of 3 plots and swaps the 2 output lines.

Observations:

- Every plot belongs to exactly 1 row and exactly 1 column.
- So each plot is added to 2 sums: `rowSum[i]` and `colSum[j]`.
- One walk over the grid fills both arrays of sums.

### Brute force

Store the grid. For each row, add its `c` cells. Then, separately, for each column, walk down all `r` rows and add.

```
for i in 0..r-1: rowSum[i] = sum of grid[i][0..c-1]
for j in 0..c-1: colSum[j] = sum of grid[0..r-1][j]
```

This is correct and already O(r · c). It just walks the grid 2 times, and the column walk jumps from row to row, which is slower in memory than walking along a row.

### Optimal

Walk the grid once, row by row, and add each cell to both of its sums:

```
rowSum = r zeros, colSum = c zeros      // 64-bit
for i in 0..r-1:
    for j in 0..c-1:
        rowSum[i] += grid[i][j]
        colSum[j] += grid[i][j]
print rowSum, then colSum
```

Now the containers:

- **C++ `vector<vector<long long>> grid(r, vector<long long>(c))`:** a vector of `r` rows, each its own vector of `c` cells. `grid[i][j]` is row `i`, column `j`. Each row is a separate block of memory, so this makes `r + 1` allocations. For 80000 rows of 1 cell that is 80001 small blocks: it works, but a flat `vector<long long>(r * c)` with `grid[i * c + j]` would be lighter.
- **Java `long[][] grid = new long[r][c]`:** the same shape. It is an array of `r` references to row arrays. `long[]` keeps real numbers; an `ArrayList<ArrayList<Long>>` would box every cell into an object, which costs much more memory and time.
- **The sums** are `vector<long long>` / `long[]`. They start at 0 by themselves in Java; in C++ we give 0 to the constructor.

The C reference shows that we do not even need to store the grid: add each number to its 2 sums as soon as it is read.

Now the tempting wrong turn. Each plot fits in `int`, so `vector<int> rowSum(r)` feels fine. **But this gives the wrong answer!** On example 2, row 1 is 10^9 + 10^9 + 10^9 = 3000000000, which is past 2147483647. An `int` wraps around and the program prints -1294967296. The size of the parts says nothing about the size of the total.

> **Note:** In C++, `long long sum = a + b;` is still wrong if `a` and `b` are `int`: the addition happens in `int` first. Make the sum variable `long long` and add into it, or cast one side with `1LL *`. In Java the same holds for `long sum = a + b;` with 2 `int`s.

The second trap is the order of `r` and `c`. A program that writes `cin >> c >> r` reads the same numbers in the same order, so nothing crashes. But it cuts them into rows of the wrong length. On a square grid this changes nothing, which is why it can pass the first test you try. On example 3 it prints `0` and then `-5 7 -2`, the 2 lines swapped.

> **Note:** Test every grid program on a grid that is not square, such as 1 × 5 and 5 × 1. Square examples hide row and column mix-ups.

## Writing The Solution

Sanity checks first:

- Are the sums 64-bit: `long long` or `long`?
- Is `r` read before `c`, and is `grid[i][j]` row `i`, column `j`?
- Does the code work for 1 × 80000 and for 80000 × 1?
- Is the output built in one string and printed once?

[[code-tabs]]

C++ stores the grid as `vector<vector<long long>>`. Java uses `long[][]` and reads with `StreamTokenizer`; its `double` `nval` holds every value up to 10^9 exactly. Python uses a list of lists, and its integers never overflow. JavaScript can use plain `Number` sums, because 8 · 10^13 is below 2^53.

## Testing / Reflection

Let's run the code on the first sample, the 2 × 3 grid. Watch each cell go into 1 row sum and 1 column sum.

[[visual:grid-sums-dry-run]]

**Time complexity:** O(r · c): each cell is added 2 times, once to its row and once to its column.

**Space complexity:** O(r · c) for the stored grid, plus O(r + c) for the sums. Without storing the grid (as in C), only O(r + c).

Interesting observations:

- **One cell, two sums.** A single pass can fill several answers at once.
- **A sum needs a wider type than its parts.** 3 numbers of 10^9 already pass the `int` limit.
- **A grid is a vector of vectors.** In C++ and Java each row is its own block; a flat array is the lighter choice for very many short rows.

Common mistakes:

- `int` sums, which overflow past 2147483647.
- Reading `c` before `r`, which only shows on grids that are not square.
- Using `ArrayList<ArrayList<Long>>` in Java, which boxes every cell.

Related problems in this chapter: `transpose-jagged-grid` (rows of different lengths) and `insert-at-positions` (more about what a vector does when it changes size).

Interview follow-ups:

- **What if we also need the sum of the whole farm?** Add up the row sums. It is at most 8 · 10^13, still inside 64 bits.
- **What if the grid were 10^5 × 10^5 with cells up to 10^9?** A row sum reaches 10^14, fine; the total reaches 10^19, which passes the 64-bit limit of about 9.2 · 10^18. You would need `__int128` in C++ or `BigInteger` in Java for the total.

**Revision card:** `vector<vector<long long>>` / `long[][]` with `grid[i][j]` = row `i`, column `j`; read `r` before `c`; add each cell to `rowSum[i]` and `colSum[j]` in one pass; all sums 64-bit.

**One pass, two sums, 64 bits, and always test a grid that is not square.**
