## Problem

**Given an `n` by `m` grid of integers (some can be negative), count the cells `(i, j)` where the total of row `i` is equal to the total of column `j`.**

```
Input:
3 3
2 1 3
0 4 2
4 1 0

Output:
5
```

The row totals are `2 + 1 + 3 = 6`, `0 + 4 + 2 = 6` and `4 + 1 + 0 = 5`. The column totals are `2 + 0 + 4 = 6`, `1 + 4 + 1 = 6` and `3 + 2 + 0 = 5`. Rows 1 and 2 (total 6) meet columns 1 and 2 (total 6) in 4 cells. Row 3 (total 5) meets column 3 (total 5) in 1 cell. That makes 5 balanced plots.

## Understand The Problem

This is a checkpoint problem, so the statement does not tell you which tool to use. Before we look for one, let's be exact about what is asked.

A plot sits in **1 row and 1 column**. The plot in row `i` and column `j` is balanced when 2 numbers are equal: the sum of the whole row `i`, and the sum of the whole column `j`. The value inside the plot itself does not matter on its own. It only matters because it is part of both sums.

So the question is not "which plots have a special value". It is "for which pairs (row, column) do the 2 totals agree". Every plot is exactly 1 such pair, and every pair is exactly 1 plot. That is the key reading of the statement, and it will decide the whole solution.

Some details that change the code:

- **Values can be negative.** A row total can be 0 or below 0 even when its values are not 0. Example: `1 -1` totals 0.
- **The grid need not be square.** A row has `m` values and a column has `n` values. With `n = 2` and `m = 3`, a row of 1s totals 3 but a column of 1s totals 2, so they never match.
- **Numbers are 1-based in the statement,** but nothing is printed except a count, so 0-based arrays inside the code are fine.
- **The answer is a count of plots,** from 0 up to `n · m`. A row that matches 3 columns gives 3 plots, not 1.

The shape of the solution, before we know it:

```
read grid -> know every row total and every column total -> for every plot (i, j): compare -> print the count
```

> **Note:** In a review problem, first translate the story into plain objects: "plot = (row, column) pair", "balanced = 2 sums equal". Once the objects are plain, the tool you already know usually shows itself.

### Questions about the input

- How big is the grid? **`n · m ≤ 2 · 10^5`.** It can be 1 long row of 2 · 10^5 plots, 1 long column, or about 447 by 447.
- How big is a value? **From -10^9 to 10^9.**
- How big can a total get? **A row has up to 2 · 10^5 values, so up to `2 · 10^5 · 10^9 = 2 · 10^14` in size.** That needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 values of 10^9 make 3 · 10^9, more than an `int` holds.

### Questions about the output

- Can the answer be 0? **Yes,** when no row total is equal to any column total.
- Can it be `n · m`? **Yes,** when every row and every column has the same total, for example an all-zero grid.
- Can it pass the `int` range? **No.** It is at most 2 · 10^5. But the totals we compare can, so the comparison must be done in 64 bits.

Now we know exactly what to count. Let's find the way.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the 3 by 3 grid `2 1 3 / 0 4 2 / 4 1 0` → `5`.

**Why this example?** It is small enough to add in your head, and the totals repeat: 2 rows share 6 and 2 columns share 6. So 1 row matches more than 1 column. A program that counts "rows with a match" prints 3 here, not 5.

**Example 2:** the 2 by 3 grid `-1 4 -2 / 3 -3 0` → `1`.

**Why this example?** The grid is not square, and there are negative values. The row totals are 1 and 0, the column totals are 2, 1 and -2. The only match is row 1 with column 2, a plot off the main diagonal. A program that only compares row `i` with column `i` prints 0 here.

**Example 3:** the 1 by 4 grid `5 0 5 -5` → `2`.

**Why this example?** With 1 row, each column has a single plot, so a column total is just that plot's value. The row total is 5, and 2 columns hold 5. It shows that "1 row" is a normal grid too, with no special case.

Let's go plot by plot on Example 1, from row 1 and column 1, and add everything by hand:

- Plot (1, 1): row 1 is `2 + 1 + 3 = 6`, column 1 is `2 + 0 + 4 = 6`. Equal, count 1.
- Plot (1, 2): row 1 is 6 again, column 2 is `1 + 4 + 1 = 6`. Equal, count 2.
- Plot (1, 3): row 1 is 6 again, column 3 is `3 + 2 + 0 = 5`. Not equal.
- Plot (2, 1): row 2 is `0 + 4 + 2 = 6`, column 1 is 6 again. Equal, count 3.
- Plot (2, 2): 6 and 6. Count 4.
- Plot (2, 3): 6 and 5. No.
- Plot (3, 1): row 3 is `4 + 1 + 0 = 5`, column 1 is 6. No.
- Plot (3, 2): 5 and 6. No.
- Plot (3, 3): 5 and 5. Count 5.

The answer is 5. Notice how often we wrote "again". We added row 1 3 times and column 1 3 times. That repetition is the clue.

### Brute force

The plain reading of the statement gives this program:

```
count = 0
for every plot (i, j):
    rowTotal = a[i][1] + ... + a[i][m]
    colTotal = a[1][j] + ... + a[n][j]
    if rowTotal == colTotal: count = count + 1
print count
```

It is clearly correct: it checks every plot, and for each it computes exactly the 2 totals the statement defines. It is our `brute.py`.

How slow is it? Each plot costs `m` additions for its row and `n` for its column, so the total is `n · m · (n + m)`. The product depends on the shape. For a square 447 by 447 grid it is about `2 · 10^5 · 900 = 1.8 · 10^8`, which C++ might survive. But for a 2 by 10^5 grid it is `2 · 10^5 · (2 + 10^5)`, about **2 · 10^10 additions**. That is many seconds even in C++, and the limit is 1 second. Our tests use exactly such long, thin grids.

> **Note:** When the cost is a product like `n · m · (n + m)`, try the extreme shapes, not only the square. With `n · m` fixed, `n + m` is largest when the grid is long and thin, and that is where a slow solution breaks.

### Optimal

Now let's recognise the pattern. Read the statement again and look for the clues:

- **Clue 1: "the sum of all values in a row / column".** A total of a whole line of the grid. It does not depend on which plot we stand on, only on which row or column.
- **Clue 2: the same totals are needed again and again.** Row `i` is used by all `m` plots in it. Column `j` is used by all `n` plots in it.
- **Clue 3: there are only `n + m` different totals** but `n · m` plots that ask for them.

When the same sums are asked for many times, the tool is **precomputation**: work out every answer once, store it in an array, and then each question is a lookup. In the prefix sums chapter we stored running sums so any range total became 1 subtraction. In the matrix chapter we kept the row minimum and the column maximum of a grid in 2 arrays. Here the "range" is a whole row or a whole column, so we do not even need prefix sums: 1 total per line is enough.

So we build 2 arrays:

```
row[i] = a[i][1] + a[i][2] + ... + a[i][m]     for every row i
col[j] = a[1][j] + a[2][j] + ... + a[n][j]     for every column j
```

Both can be filled in **1 pass** over the grid: when we read the value at `(i, j)`, we add it to `row[i]` and to `col[j]`. Every value goes into exactly 1 row total and exactly 1 column total, which is what the definitions say. That pass costs `n · m` additions.

After that, plot `(i, j)` is balanced exactly when `row[i] == col[j]`. That is 1 comparison per plot, so `n · m` comparisons in all. The whole solution is **O(n · m)**, which is the size of the input. We cannot do better in order, because we must read every value at least once.

Let's walk Example 1 with the arrays:

```
grid:          row totals
2 1 3          row[1] = 6
0 4 2          row[2] = 6
4 1 0          row[3] = 5

column totals: col[1] = 6, col[2] = 6, col[3] = 5
```

Now compare each row total with each column total:

- `row[1] = 6`: equal to `col[1]` and `col[2]`. 2 plots.
- `row[2] = 6`: equal to `col[1]` and `col[2]`. 2 more plots, 4 so far.
- `row[3] = 5`: equal to `col[3]`. 1 more plot, 5 in all.

We print 5, the same as by hand, but each total was added only once.

**Why is it correct?** By definition, plot `(i, j)` is balanced when the sum of row `i` equals the sum of column `j`. After the pass, `row[i]` holds exactly the sum of row `i` and `col[j]` holds exactly the sum of column `j`, because each value was added to its own row and its own column once. The double loop visits every pair `(i, j)` once, and every pair is exactly 1 plot. So the count is exactly the number of balanced plots.

Now the tempting wrong turns.

The first is to store the totals in `int`. The values fit in an `int`, so it feels natural. On the samples it works. **But this gives the wrong answer!** Take 1 row `10^9 10^9 10^9 10^9 10^9 294967296`. The true row total is `5294967296`. An `int` keeps only the last 32 bits, and `5294967296 - 2^32 = 10^9`. So the wrapped row total is `1000000000`, and it "matches" the 5 columns that hold `10^9`. The true answer is 0. The lesson: when you add many values, size the type for the **sum**, not for the single value.

The second wrong turn is to read "row total equals column total" as "row `i` against column `i`". It is easy to slip into, because square grids make you think of the diagonal. On Example 1 it gives 3, on Example 2 it gives 0. The statement talks about the plot in row `i` and column `j`, any `i` and any `j`. Every plot is a pair, and every pair must be checked.

The third wrong turn is a `break` after the first match inside the column loop. It looks like a small speed-up: "row `i` is balanced, move on". But the question counts plots, not rows. Row 1 of Example 1 matches 2 columns, so it gives 2 plots. With the `break`, the program prints 3.

> **Note:** Before you add a `break`, ask: "am I counting objects, or am I asking whether one exists?" A `break` is right for "does any column match this row". It is wrong for "how many plots match".

Could we avoid the `n · m` comparisons by grouping equal totals? Yes: count how many columns have each total, and then each row needs only 1 lookup. That needs hashing or sorting, which come in later modules. Here it brings nothing in order anyway: reading the grid is already `n · m`, so the comparisons do not change the time complexity.

**C++: 2 total arrays in `long long`, then compare every pair.**

```cpp
vector<long long> row(n, 0), col(m, 0);
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        row[i] += g[i][j];
        col[j] += g[i][j];
    }
long long count = 0;
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++)
        if (row[i] == col[j]) count++;
cout << count << "\n";
```

`row` has `n` boxes and `col` has `m` boxes. Mixing the 2 sizes is a classic bug on non-square grids, so the loops always use `i < n` for rows and `j < m` for columns.

**Java: the same with `long`.**

```java
long[] row = new long[n], col = new long[m];
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        row[i] += g[i][j];
        col[j] += g[i][j];
    }
long count = 0;
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++)
        if (row[i] == col[j]) count++;
System.out.println(count);
```

A new `long[]` in Java starts filled with 0, so both arrays are ready to add into. Read the values with `in.nextLong()` or store them in a `long[][]`, so every addition happens in 64 bits.

## Writing The Solution

If the 2 arrays are clear, the code is short. Sanity checks first:

- Are `row` and `col` 64-bit?
- Does `row` have `n` boxes and `col` have `m` boxes, and do the loops use the right bound for each?
- Does every value go into exactly 1 row total and 1 column total?
- Does the double loop visit every pair `(i, j)`, not only `i == j`?
- Is there no `break` after a match?
- Is the printed number a count of plots?

[[code-tabs]]

The C++, Java and Python programs keep the grid and fill `row` in a row pass and `col` in a column pass, so the dry run below can show each total as it appears. The C and JavaScript programs fill both arrays in 1 pass while reading. All of them then compare every row total with every column total. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals of 2 · 10^14 are safe. Java reads with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the 6 totals appear, then the 5 matches.

[[visual:balanced-plots-dry-run]]

The rows give 6, 6 and 5, the columns give 6, 6 and 5. Then rows 1 and 2 each match 2 columns, and row 3 matches 1. The count ends at 5.

**Time complexity:** O(n · m). The pass that builds the totals does `2 · n · m` additions, and the comparison loop does `n · m` comparisons. For `n · m = 2 · 10^5` that is under 10^6 steps, against about 2 · 10^10 for the brute force on a 2 by 10^5 grid.

**Space complexity:** O(n · m) if we store the grid, but only O(n + m) extra for the 2 total arrays. The C and JavaScript programs show that the grid itself need not be kept at all: each value is used once, while reading.

Interesting observations:

- **A plot is a pair (row, column).** Seeing that turns a grid problem into "compare 2 short arrays".
- **Repeated sums mean precompute.** `n · m` plots ask for only `n + m` different totals.
- **The type follows the sum, not the value.** Values fit in 32 bits; their totals do not.
- **Long thin grids hurt the brute force most.** `n · m · (n + m)` is largest when `n + m` is largest.
- **Count, do not detect.** A `break` turns a count into a yes or no.

How we tested it:

- The brute force, adding every row and column again for each plot, checked every small test.
- A row of big values whose total is `2^32` more than one of its cells catches 32-bit totals. The same trick in a single column checks the column side.
- Grids where 1 row matches many columns catch the early `break`.
- Non-square grids and matches off the diagonal catch "row `i` against column `i`".
- An all-zero row of 2 · 10^5 plots and a 447 by 447 grid where every line has the same total make the answer `n · m`.
- Grids of 2 by 10^5 and 10^5 by 2 make the brute force do about 2 · 10^10 additions.

Common mistakes:

- Keeping the totals in `int`.
- Comparing row `i` only with column `i`.
- Breaking out of the column loop after the first match.
- Using `n` where `m` belongs, which crashes or misreads non-square grids.
- Re-adding a whole row and column for every plot.

Related problems in this chapter: `cheap-k-square-plots` (sums of k by k squares, where a whole-line total is not enough and 2D prefix sums take over), `all-stretch-totals-sum` (another "add up many overlapping sums" question solved by counting each value's share), and `union-distinct-sorted-lists` (2 lists compared in 1 pass).

Interview follow-ups:

- **What if the grid is too big to store?** Read it once, add each value to `row[i]` and `col[j]`, and throw it away. Only the 2 arrays stay.
- **What if `n` and `m` are both 10^5 but the grid is given as a few nonzero cells?** The totals are still easy to build from the nonzero cells, but `n · m` pairs is 10^10. Then you count, for every total value, how many rows and how many columns have it, and multiply. That needs a map or sorting, which come later in the course.
- **What if a plot is balanced when the row total is at least the column total?** Then the comparison becomes `>=`, and the counting trick with sorting gives O((n + m) log(n + m)).
- **What if the grid changes between questions?** Changing 1 value at `(i, j)` by `d` changes only `row[i]` and `col[j]` by `d`. The arrays update in O(1).

**Revision card:** 1 pass: `row[i] += a[i][j]`, `col[j] += a[i][j]`, in 64 bits; then count the pairs with `row[i] == col[j]`; O(n · m) time, O(n + m) extra.

**When many questions ask for the same few sums, compute each sum once and let every question become a lookup.**
