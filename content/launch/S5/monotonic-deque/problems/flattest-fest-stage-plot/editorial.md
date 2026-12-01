## Problem

**Given a map of `n` rows and `m` columns of levels from 0 to 9, and a plot size of `a` rows by `b` columns, find the plot with the smallest spread (highest level minus lowest level). Print the spread and the row and column of its top-left square, taking the first such plot in reading order. The map has up to `2 · 10^5` squares, and a plot can be almost as big as the map.**

```text
Input              Output
4 5 2 3            1 1 1
34459
33468
12267
11229
```

The plot at row 1, column 1 holds `3 4 4` and `3 3 4`: highest 4, lowest 3, spread 1. No plot is perfectly flat. The plot at row 3, column 1 (`1 2 2` and `1 1 2`) also has spread 1, but it comes later in reading order. The right side of the map is the worst place for a stage: the 9s in column 5 make every plot that reaches them steep. With a map of a few hundred thousand squares, nobody can check the plots one by one, and that is the problem to solve.

## Understand The Problem

Let's not jump to code. A grid problem has more ways to get the directions wrong than a list problem, so let's fix them first.

> **Note:** In an interview, for any grid problem, ask: "which number is rows and which is columns?", "can the shape be rotated?" and "how are ties broken: by row first or by column first?". Write the answers next to the input format before you write any loop.

Let's break the statement into its **key parts**:

- The map is `n` rows by `m` columns. Each square holds **one digit**, 0 to 9, and a row is given as a string of `m` digits with no spaces.
- A plot is exactly **`a` rows tall and `b` columns wide**. It **cannot be turned**: an `a × b` plot is not a `b × a` plot.
- The **spread** of a plot is `max − min` of its squares.
- We want the **smallest spread**, and among the plots that have it, the **first in reading order**: smallest row, then smallest column.
- Rows and columns are printed **from 1**.

Before any logic, let's write the shape of the function we will fill in:

```python
def flattest_plot(h, a, b):
    # h: the map, a list of n rows, each a list of m digits
    # a, b: the plot is a rows tall and b columns wide
    # return: (spread, row, column) of the first plot in reading order with the smallest spread
    ...
```

### Questions about the input

- How big is the map? **`n · m ≤ 2 · 10^5`.** It can be square (about `447 × 447`), very wide (`1 × 200000`) or very tall (`200000 × 1`).
- How big is a plot? **From `1 × 1` to the whole map.**
- What levels? **Digits 0 to 9.** So every spread is between 0 and 9.

### Questions about the method

- How many plots? `(n − a + 1) · (m − b + 1)`. For a `1 × 200000` map with `b = 100000`, about `10^5` plots, each with `10^5` squares.
- May we read every square of every plot? **Correct, but slow.** For that thin map, about `10^10` square reads.
- Does a 2D window fall apart into 1D windows? **Yes**, and that is the key. We will see it in the examples.
- Is there anything special about the digits? **A little.** With only ten levels, other tricks exist (we mention one at the end), but we want a method that would work for any levels, because the next map may be measured in centimetres.

### Questions about the output

- Three numbers on one line: `spread row col`.
- Since `a ≤ n` and `b ≤ m`, at least one plot always fits, so there is always an answer.
- No overflow anywhere: every value is a digit.

### Questions about the order of work

- Can we process the map one row at a time? **Partly.** A plot spans `a` rows, so the answer for a plot needs information from `a` rows. We will first summarise each row, then combine the summaries down the columns.
- Do we need the plots in reading order? **Only at the end**, for the tie rule. The summaries can be built in any order, and a final scan in reading order picks the first best plot.

### Reading the map

The first sample, with rows and columns numbered from 1, and the first plot (2 rows by 3 columns) marked:

```text
          col 1  2  3  4  5
row 1        [3  4  4] 5  9
row 2        [3  3  4] 6  8
row 3         1  2  2  6  7
row 4         1  1  2  2  9
```

There are `(4 − 2 + 1) · (5 − 3 + 1) = 3 · 3 = 9` plots. The top-left corner of a plot can be in rows 1 to 3 and columns 1 to 3. The marked one is the answer.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 1 1 1
7
-> 0 1 1
```

**Why this example?** The smallest map. A plot of one square has spread 0.

```text
2 3 1 2
019
555
-> 0 2 1     (row 2: 5 5)
```

**Why this example?** The plot is 1 row tall and 2 columns wide. The plots in row 1 are `0 1` (spread 1) and `1 9` (spread 8); in row 2 both are `5 5` (spread 0). If the plot were turned (2 rows by 1 column), the columns would give `0 5`, `1 5`, `9 5`: spreads 5, 4, 4, and the answer would be `4 1 2`. The orientation matters.

```text
3 3 2 2
111
111
111
-> 0 1 1
```

**Why this example?** All four plots have spread 0. The answer is the first in reading order, row 1 column 1. A solution that replaces the answer on an equal spread prints `0 2 2`.

```text
2 3 2 2
091
111
-> 8 1 2
```

**Why this example?** Two plots: columns 1 to 2 hold `0 9 1 1` (spread 9), columns 2 to 3 hold `9 1 1 1` (spread 8). It looks innocent, but it catches a nasty slip in the fast method, as we will see: if the lowest level of a plot is taken from the wrong table, both plots get spread 8, and the answer becomes `8 1 1`.

```text
2 2 2 2      highest of the plot: max(row 1: 0 9, row 2: 9 0) = max(9, 9) = 9
09           lowest of the plot:  min(row 1: 0 9, row 2: 9 0) = min(0, 0) = 0
90           -> 9 1 1
```

**Why this example?** It shows the idea of the solution on the smallest scale. The highest level of a block is the highest of the **row highs**, and the lowest is the lowest of the **row lows**.

Let's write down what we notice:

- The max of an `a × b` plot = the max, over its `a` rows, of the max of `b` neighbouring squares in that row. The same for the min. A 2D window max is a **1D window max of 1D window maxima**.
- For a fixed row, the "max of `b` neighbours" for every starting column is a **sliding window maximum** along the row.
- For a fixed column of those row maxima, the max of `a` neighbours going down is again a **sliding window maximum**, this time down the column.
- Each sliding window maximum costs `O(length)` with the lesson's deque.

### Brute force

For every top-left corner, read the whole plot.

```python
def flattest_plot(h, a, b):
    n, m = len(h), len(h[0])
    best = None
    for r in range(n - a + 1):
        for c in range(m - b + 1):
            cells = [h[i][j] for i in range(r, r + a) for j in range(c, c + b)]
            spread = max(cells) - min(cells)
            if best is None or spread < best[0]:
                best = (spread, r + 1, c + 1)
    return best
```

This is **`O((n − a + 1)(m − b + 1) · a · b)`**. When the plot is about half the map in each direction, both factors are about a quarter of `n · m`: for a square map of `2 · 10^5` squares that is about `(5 · 10^4)^2 = 2.5 · 10^9` reads, and for a `1 × 200000` map with `b = 100000` it is `10^10`. Too slow. Note the update uses `<`, so ties keep the first plot in reading order, because the loops go row by row, column by column.

**A better but still slow idea.** Use the observation, but compute each row's window maxima by scanning the `b` squares, and each column's by scanning the `a` row maxima. That costs `O(n · m · b)` for the first pass and `O(n · m · a)` for the second. On a square map with plots of half its size, that is about `2 · 10^5 · 224 · 2`, roughly `10^8`, fast enough. But on the thin map, the first pass is `(m − b + 1) · b = 10^5 · 10^5 = 10^10` again. The separation helps only if each 1D window is fast, whatever its width.

What could be faster? Let's go through the usual boxes:

- **2D prefix sums**: great for the **sum** of a block, useless for max and min, because a max cannot be "subtracted out".
- A **2D sparse table**: answers any block max in `O(1)`, but needs about `n · m · log n · log m` numbers of memory, too much for a general tool here, and complex to write.
- **Two passes of the 1D deque**: each pass is `O(n · m)`, and there are four of them (max and min, rows and columns). This is the method.

> **Note:** The separation works because max (and min) is **associative**: the max of a block can be computed in any grouping, row by row first or column by column first, and the result is the same. Any operation with that property (gcd, bitwise and, bitwise or) separates the same way. Sum separates too, but for sums prefix sums are simpler.

**A closer look at the separation.** Take a small map and a `2 × 2` plot, and compute the max of every plot in both orders:

```text
map         rows first (width 2)     then columns (height 2)
5 1 7       max(5,1)=5  max(1,7)=7   rows 1-2: max(5,4)=5  max(7,8)=8
4 2 8       max(4,2)=4  max(2,8)=8   rows 2-3: max(4,9)=9  max(8,6)=8
9 3 6       max(9,3)=9  max(3,6)=6

            columns first (height 2) then rows (width 2)
            rows 1-2: 5 2 8          max(5,2)=5  max(2,8)=8
            rows 2-3: 9 3 8          max(9,3)=9  max(3,8)=8
```

Both orders give the same four plot maxima, `5 8 / 9 8`, and each matches reading the plot directly (the top-left plot holds `5 1 4 2`, max 5). The first pass shrinks every row from `m` values to `m − b + 1` "row highs"; the second shrinks every column of those from `n` to `n − a + 1`. Nothing is lost, because the high of a block is the high of its row highs.

**Wrong turn.** "Then compute, for every row, the spread of every window of `b` squares, and take the **largest row spread** of the `a` rows as the plot's spread." It feels natural: each row tells you how bumpy it is. Try the map `11 / 99` with a `2 × 2` plot. Row 1 has spread 0, row 2 has spread 0, so the largest row spread is 0. But the plot holds a 1 and a 9: spread 8. The max and the min of a plot can come from **different rows**, and the row spreads never see that. **Lesson: carry the max and the min separately through both passes, and subtract only at the very end.**

**A second wrong turn.** With the max and the min carried separately, a slip in the second pass is very easy: you write the column pass for the max on the table of row maxima, and then copy it for the min and forget to change the table. The min pass then reads the **row maxima** and takes their smallest value. On `091 / 111` with a `2 × 2` plot: the row maxima are `9 9` (row 1) and `1 1` (row 2); their column minimum is 1 for both plots, while the true lowest level of the first plot is 0. The first plot's spread comes out as `9 − 1 = 8` instead of 9, it ties with the second, and the answer moves to column 1. **Lesson: two pipelines that look alike must not share a table by accident. Name them clearly (`rmax`, `rmin`) and check which one each pass reads.**

### Optimal

We build four tables. With indices from 0, and `cols = m − b + 1`, `rows = n − a + 1`:

1. **Row maxima** `rmax[r][c]` = max of `h[r][c .. c + b − 1]`, for every row `r` and every `c < cols`. One deque pass of width `b` along each row.
2. **Row minima** `rmin[r][c]` = min of the same squares. Another deque pass per row, with the comparisons flipped.
3. **Plot maxima** `pmax[r][c]` = max of `rmax[r .. r + a − 1][c]`, for every `r < rows` and `c < cols`. One deque pass of height `a` down each column of `rmax`.
4. **Plot minima** `pmin[r][c]` = min of `rmin[r .. r + a − 1][c]`, down each column of `rmin`.

Then `pmax[r][c] − pmin[r][c]` is the spread of the plot with top-left corner `(r, c)`. A final scan in reading order keeps the first smallest spread.

Why is `pmax[r][c]` the max of the plot? The plot is rows `r .. r + a − 1` and columns `c .. c + b − 1`. Its max is the max over those rows of "the max of that row's part", and that part is exactly `h[i][c .. c + b − 1]`, whose max is `rmax[i][c]`. So the plot max is `max(rmax[r][c], ..., rmax[r + a − 1][c])`, a window of height `a` down column `c` of `rmax`. That is `pmax[r][c]`. The same argument with min gives `pmin`.

Each pass is the lesson's window maximum (or minimum) with a deque of positions: pop from the back the positions whose value is not better than the new one, push the new one, pop from the front the position that has left the window, read the front once the window is full. We write it once, as a function that walks a sequence with a **step**, so the same code walks a row (step 1) and a column (step `cols`) of a flat array.

Let's run the first sample, `a = 2`, `b = 3`.

Row passes, width 3 (each row has 3 windows):

```text
row       squares       rmax          rmin
1         3 4 4 5 9     4  5  9       3  4  4
2         3 3 4 6 8     4  6  8       3  3  4
3         1 2 2 6 7     2  6  7       1  2  2
4         1 1 2 2 9     2  2  9       1  1  2
```

Column passes, height 2, on `rmax` and on `rmin` (each column has 3 windows):

```text
plot (row, col)   pmax = max of two rmax   pmin = min of two rmin   spread
(1, 1)            max(4, 4) = 4            min(3, 3) = 3            1
(1, 2)            max(5, 6) = 6            min(4, 3) = 3            3
(1, 3)            max(9, 8) = 9            min(4, 4) = 4            5
(2, 1)            max(4, 2) = 4            min(3, 1) = 1            3
(2, 2)            max(6, 6) = 6            min(3, 2) = 2            4
(2, 3)            max(8, 7) = 8            min(4, 2) = 2            6
(3, 1)            max(2, 2) = 2            min(1, 1) = 1            1
(3, 2)            max(6, 2) = 6            min(2, 1) = 1            5
(3, 3)            max(7, 9) = 9            min(2, 2) = 2            7
```

The smallest spread is 1, at `(1, 1)` and `(3, 1)`. Reading order picks `(1, 1)`. The output is `1 1 1`.

Let's also watch one deque pass in detail, the row max of row 1, `3 4 4 5 9`, width 3. The deque holds positions, values in brackets, front to back:

```text
pos  value  pop back          push   pop front (pos <= i - 3)   window full?   output
0    3      -                 0      -                          no
1    4      0 (3 <= 4)        1      -                          no
2    4      1 (4 <= 4)        2      -                          yes            4
3    5      2 (4 <= 5)        3      -                          yes            5
4    9      3 (5 <= 9)        4      -                          yes            9
```

Here the values only rise, so every new square pops the one before it and the deque never holds more than one position. In a falling row such as `9 8 7 6`, nothing is popped at the back, and positions leave only at the front when they fall out of the window.

And one column pass in detail: column 1 of `rmax` holds `4 4 2 2` (rows 1 to 4), height 2.

```text
pos  value  pop back        push   pop front (pos <= i - 2)   window full?   output (pmax)
0    4      -               0      -                          no
1    4      0 (4 <= 4)      1      -                          yes            4   plot (1, 1)
2    2      -               2      -                          yes            4   plot (2, 1)
3    2      2 (2 <= 2)      3      1 (1 <= 1)                 yes            2   plot (3, 1)
```

At position 3 both ends work in one step: the 2 at position 2 is popped at the back (the new 2 is just as high and newer), and the 4 at position 1 leaves at the front, because the window now covers rows 3 and 4 only. The outputs `4 4 2` are the `pmax` values of the three plots in column 1, as in the table above.

The second sample is a column problem in disguise: `a = 3`, `b = 1`, so each row pass has width 1 (`rmax = rmin = h`), and each plot is a whole column. The column passes give spreads `9 − 1 = 8`, `0`, `0`, `0`; the first 0 is column 2, so the output is `0 1 2`.

**Why can each pass be trusted?** Every pass is the same small machine, so it is enough to trust it once. Its promise after reading position `i` is the lesson's: the deque holds positions inside the window, in order, with values falling from front to back (for the max), and every position in the window that is not in the deque was popped by a newer position with a value at least as high, which is still in the window. So the highest value of the window is at the front. The only things that change between the four passes are where the sequence lives in memory (`start`, `step`), how long the window is (`a` or `b`), and whether "better" means higher or lower. That is why the code has one window function with parameters instead of four copies: four copies are four chances for the slip of the second wrong turn.

**The tie rule.** We scan the plots row by row, and inside a row column by column, and replace the answer only on a **strictly smaller** spread. So the first plot with the smallest spread in that order is kept. If we used `≤`, the last one would be kept.

**What about the shape of the outputs?** It is easy to lose track of table sizes, so let's list them for the first sample: `h` is `4 × 5`; after the row passes, `rmax` and `rmin` are `4 × 3` (the table keeps all 4 rows, but each row now has only 3 window starts); after the column passes, `pmax` and `pmin` are `3 × 3`, one value per plot. In general: `n × m`, then `n × (m − b + 1)`, then `(n − a + 1) × (m − b + 1)`. If any table in your code has a different size, an index is off by one somewhere.

**Edge shapes.** When `b = 1`, the row pass is a copy (`rmax = rmin = h`); when `b = m`, every row has a single window and the row pass gives the max and min of each whole row. The same for `a` in the column pass. Our window function handles all of these without special cases, because a window of width 1 outputs every value and a window of the full length outputs one value at the end. It is still worth testing them, because special cases are where index formulas break: the tests have one-row maps, one-column maps, one-square plots and whole-map plots.

**How many steps?** Pass 1 and pass 2 walk every row once: `O(n · m)` each. Passes 3 and 4 walk every column of a table with `n` rows and `cols` columns: `O(n · cols) ≤ O(n · m)` each. The final scan is `O(rows · cols)`. Inside every pass, each position enters the deque once and leaves at most once. So the total is **`O(n · m)`**, about a few million simple steps for `2 · 10^5` squares, whatever the shape of the map and the size of the plot.

Pseudocode:

```text
window(seq, w, better):        # better is "<=" for max, ">=" for min
    deque = empty, out = []
    for i, x in seq:
        while deque not empty and seq[back] better-or-equal-loses-to x: pop back
        push i
        if front <= i - w: pop front
        if i >= w - 1: out.append(seq[front])
    return out

rmax[r] = window(row r of h, b, max); rmin[r] = window(row r of h, b, min)
pmax[.][c] = window(column c of rmax, a, max); pmin[.][c] = window(column c of rmin, a, min)
scan r, c in reading order: keep the first smallest pmax - pmin
```

The front check uses `if`, not `while`: in a window of a fixed number of positions, exactly one position can leave per step, as in the lesson.

## Writing The Solution

Some sanity checks before we write:

- Does the row pass use width `b` and the column pass height `a`? Yes. Swapping them turns the plot.
- Does the min column pass read `rmin`, not `rmax`? Yes.
- Is the number of plot columns `m − b + 1` and of plot rows `n − a + 1`? Yes; when `b = m` there is one plot column.
- Are the outputs made only once the window is full (`i ≥ w − 1`)? Yes; the output of a pass has `length − w + 1` values.
- Is the answer replaced only on a strictly smaller spread, scanning rows in the outer loop? Yes.
- Are the row and column printed from 1? Yes.

**Reading the map.** Each row is one token of `m` digits. In C++ and Java we read it as a string and turn each character into a number with `ch − '0'`; in C with `scanf("%s")` into a buffer of size `m + 2`; in Python we read the raw bytes and subtract 48 (the code of `'0'`); in JavaScript `charCodeAt(c) − 48`. Reading the digits one by one as numbers would fail, because there are no spaces between them.

**One flat array.** C++, Java, C and JavaScript keep every table in one flat array, `h[r * m + c]`, `rmax[r * cols + c]`, and so on. The window function takes a `start`, a `step` and a `length`: a row of `h` is `start = r * m`, `step = 1`, `length = m`; a column of `rmax` is `start = c`, `step = cols`, `length = n`. One function serves all four passes. In Python, the reference uses lists of lists and builds each column of `rmax` as a new list before the pass; that is simpler to read and fast enough. Its two window functions, `window_max` and `window_min`, differ only in one comparison; they are kept separate so that each reads like the lesson's code. The Python reference also stores the plot tables by column (`colmax[c][r]`), because that is the order in which the column pass produces them, and reads them back as `colmax[c][r]` in the final scan, which still goes row by row in the outer loop to respect the tie rule.

**How fast is it in practice?** For a `447 × 447` map, each pass touches about `2 · 10^5` values with a handful of operations each, so the whole run is a few million simple steps: a few milliseconds in C++ and well under a second in Python. The shape of the map does not matter: a `1 × 200000` map has one long row pass and `10^5` tiny column passes, and a `200000 × 1` map the other way round, and both cost about the same.

[[code-tabs]]

Here is the index arithmetic for the first sample, where `m = 5`, `b = 3`, so `cols = 3`:

```text
table   size          element (r, c) lives at   a row is              a column is
h       4 x 5         r * 5 + c                 start r * 5, step 1   start c, step 5
rmax    4 x 3         r * 3 + c                 start r * 3, step 1   start c, step 3
pmax    3 x 3         r * 3 + c                 -                     -
```

The column pass reads `rmax` with `start = c` and `step = 3`: positions `c, c + 3, c + 6, c + 9`, which are rows 1 to 4 of column `c`. It writes its outputs into `pmax` at `r * 3 + c`. In Java the row pass copies each row's output into `rmax` with `System.arraycopy`; in JavaScript the C-style window function writes straight into a `subarray` view of `rmax`, so no copy is needed.

> **Note:** The flat array with a `step` is a common trick for 2D problems in C-like languages. It avoids `vector<vector<int>>` (many small allocations) and lets one loop walk rows and columns alike. The price is that every index is computed by hand, so write the formula `r * width + c` in one place and reuse it.

## Testing / Reflection

Let's watch the final scan of the first sample: each plot with its highest and lowest level and its spread, and the moments when a new flattest plot is found.

[[visual:fest-plot-dry-run]]

### What is the time complexity?

Four deque passes over tables of at most `n · m` values, plus one scan of the plots: the time complexity is **`O(n · m)`**, independent of `a` and `b`.

```text
method                           1 x 200000 map, b = 100000     447 x 447 map, a = b = 224
read every plot                  about 10^10 reads              about 2.5 * 10^9 reads
1D windows by scanning           about 10^10 reads              about 10^8 reads
1D windows with deques           about 10^6 steps               about 10^6 steps
```

### What is the space complexity?

`O(n · m)` for the map and the four tables. We could save memory by computing the plot spread column by column and keeping only the best answer, but the scan in reading order is simpler with the full tables, and `2 · 10^5` values per table is small.

### Interesting observations

- The method never looks at a plot as a whole. Each square is touched a constant number of times, so a giant plot costs the same as a tiny one.
- Swapping the order of the passes (columns first with height `a`, then rows with width `b`) gives the same tables, because max is associative. Choose the order that walks memory in the friendliest way; rows first is natural for a row-by-row flat array.
- Because the levels are digits, there is also a completely different method: for each level `v` from 0 to 9, a 2D prefix count tells whether a plot contains `v`; then the spread of a plot is "highest present level − lowest present level". That is `O(10 · n · m)`, also fast. It depends on the tiny range of levels; the deque method does not, and works for levels up to `10^9` unchanged.
- The answer is 0 exactly when some plot is all one level. A quick check: for a plain map (one level everywhere), the answer must be `0 1 1`.
- The same idea goes up in dimension: the max of a box in a 3D block of numbers is three passes of the 1D deque, one along each axis. In general, `d` dimensions need `d` passes, each linear in the size of the data.
- Spread itself does **not** separate: the spread of a plot is not the spread of the row spreads, nor the max of them, as the first wrong turn showed. Max and min separate; their difference does not. Whenever a quantity is built from simpler ones, check which of the simple ones have the "any grouping" property, carry those, and combine at the end.
- Rows first is also the friendlier order for the computer: the row pass reads `h` from left to right, one value after another in memory. The column pass reads `rmax` with a jump of `cols` values each time, which is slower per value on big maps, but by then the table is narrower (`cols ≤ m`). On maps of `2 · 10^5` squares the difference is small; on maps of `10^8` squares it would decide which order to choose.
- The final scan is the only place where the order of plots matters. All four passes could run in any order of rows and columns, even in parallel, without changing the tables.
- For `a = n` and `b = m` there is one plot, and its spread is `max − min` of the whole map.
- For `a = b = 1` every plot is one square, and the answer is always `0 1 1`.
- When the map is random digits and the plot is big, almost every plot contains both a 0 and a 9, and the answer is `9 1 1`. Our large tests therefore plant flat patches, use smooth terrain or only two levels, so that the answer is not the same boring number every time.

### Common mistakes

- Swapping `a` and `b`: the plot turns, and the answer changes whenever `a ≠ b`.
- Taking the largest row spread as the plot spread: the max and the min can come from different rows.
- Feeding the row maxima into the min column pass.
- Updating the answer on `≤`: ties print the last plot instead of the first.
- Printing rows and columns from 0.
- Reading the map as numbers separated by spaces: the rows are digit strings.
- Producing a window output before the window is full, which shifts every later output by one.
- Using `while` at the front in a window of fixed size: not wrong, since it pops at most one position anyway, but it hides the fact that exactly one position leaves per step; in the time-window problems of this chapter the `while` is needed, here the `if` is enough.
- Mixing up `n` and `m` when computing `cols` and `rows`: on a square map nothing shows, on a thin map the program reads outside the table.
- Reading every square of every plot: correct, but up to `10^10` steps on a thin map.

Before random testing, three checks by hand catch most slips:

- A plain map must give `0 1 1`.
- `a = n`, `b = m` must give `max − min` of the whole map, at `1 1`.
- A map with a single 9 in a sea of 0s and a plot that cannot avoid it (for example `1 6 1 4` with `000900`) must give spread 9; if it gives 0, the windows are shifted.

**How the tests aim at the wrong solutions.** Maps with `a ≠ b` in both directions (`1 × 2` plots, `3 × 1` plots, `100 × 7` plots) catch the swapped sizes. **plain** and **stripes** maps, where many plots tie, catch the `≤` update. **patch** maps, random digits with flat patches planted in them, give plots whose lowest level comes from a different row than their highest, which catches the min pass that reads the row maxima. Thin maps (`1 × 200000` and `200000 × 1`) with plots of half their length, and a square map with plots of half its side, make reading every plot run out of time.

A good way to read the dry run: it shows only the final scan, so before watching it, compute the `pmax` and `pmin` of two or three plots by hand from the tables above and predict their spreads. Then check that the "flattest so far" frame appears only once, at the very first plot, because no later plot is strictly flatter than spread 1. If you expected a second "flattest so far" frame at row 3, column 1, the tie rule has not clicked yet.

How sure can we be? A **stress test** against the brute force: thousands of random maps up to `8 × 8`, with every plot size, levels from all ten digits and from only two (many ties), and smooth maps where spreads vary slowly. Every wrong solution above fails within the first hundred maps.

### Edge cases our tests check

One square; one-square plots; the plot is the whole map; `a ≠ b` where turning the plot changes the answer; every plot tied; a plot whose lowest level sits in a different row than its highest; a flat hollow in the middle; a flat plot touching the right edge; a tall thin plot; two flat rows where the upper one wins; a single column; a single row where every plot holds the 9; `1 × 200000` and `200000 × 1` maps with plots of half their length; a `447 × 447` map with `224 × 224` plots; a plain map where every plot has spread 0.

### Interview follow-ups

- "Print how many plots have the smallest spread." Count during the final scan instead of keeping the first.
- "Print the flattest plot whose lowest level is at least 5 (the ground must be high enough not to flood)." The tables already hold `pmin`; skip plots with `pmin < 5` in the final scan, and print `-1` if none is left.
- "The stage can be turned." Run the method twice, with `(a, b)` and `(b, a)`, and take the better answer, minding the tie rule across both runs.
- "Find the largest square plot with spread at most `d`." Binary search on the side length: for each length, run the method and check whether the smallest spread is at most `d`. `O(n · m · log(min(n, m)))`.
- "Levels go up to `10^9`." The deque method does not change; only the counting method from the observations stops working.
- "Many queries: different plot sizes on the same map." Each query is a new `O(n · m)` run; with many queries, precompute a 2D sparse table if memory allows.
- "Also report the average level of the best plot." Averages need sums, and sums of blocks come from 2D prefix sums in `O(1)` each, so add a prefix-sum table next to the deque passes.
- "The ground staff can dig one square down by one level per hour: what is the fewest hours to make some plot perfectly flat at its lowest level?" For a plot, that is the sum of `(h − min)` over its squares, which is `sum − min · a · b`: the deque gives the min, prefix sums give the sum, and the answer is the smallest value over all plots.
- "The map is a torus (it wraps around at the edges)." Copy the map so that it repeats once in each direction, run the method, and only keep plots whose top-left corner is in the original map.

**Reflection links a new idea to an old one: the lesson's window maximum slid along one row, and a plot is just a window of windows, so two passes of the same deque, first along the rows and then down the columns, find the highest and lowest level of every plot in time that does not depend on the plot's size at all.**
