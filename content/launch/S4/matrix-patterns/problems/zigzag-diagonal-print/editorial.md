## Problem

**Given an `n × m` grid of token numbers, print its diagonals `i + j = 0, 1, ..., n + m - 2`, 1 per line, walking the even diagonals up-right and the odd diagonals down-left.**

```
Input:
3 4
1 2 3 4
5 6 7 8
9 10 11 12

Output:
1
2 5
9 6 3
4 7 10
11 8
12
```

There are `3 + 4 - 1 = 6` diagonals. Diagonal 2 holds the desks `(2, 0)`, `(1, 1)` and `(0, 2)`; it is even, so it is walked up-right, from row 2 to row 0: `9 6 3`. Diagonal 3 is odd, so it is walked down-left, from column 3 to column 1: `4 7 10`.

## Understand The Problem

Let's not jump to code. Let's first be sure what a "diagonal" is here and in which order its desks come.

The key idea of the whole problem is 1 sum: **on diagonal `d`, every desk has `i + j = d`**. Look at the sample with the row and column of each token:

```
         col 0  col 1  col 2  col 3
row 0:     1      2      3      4
row 1:     5      6      7      8
row 2:     9     10     11     12
```

- `i + j = 0`: only `(0, 0)`, token 1.
- `i + j = 1`: `(0, 1)` and `(1, 0)`, tokens 2 and 5.
- `i + j = 2`: `(0, 2)`, `(1, 1)`, `(2, 0)`, tokens 3, 6, 9.
- `i + j = 3`: `(0, 3)`, `(1, 2)`, `(2, 1)`, tokens 4, 7, 10.
- `i + j = 4`: `(1, 3)`, `(2, 2)`, tokens 8 and 11.
- `i + j = 5`: `(2, 3)`, token 12.

The smallest sum is `0 + 0 = 0` and the largest is `(n - 1) + (m - 1) = n + m - 2`. So the diagonals are **`d = 0, 1, ..., n + m - 2`**, which is **`n + m - 1` diagonals**. For the sample, `3 + 4 - 1 = 6`. Every diagonal in that range has at least 1 desk, so no line is empty.

Now the order inside a diagonal:

- **Even `d`, up-right:** row goes down by 1, column goes up by 1. So it starts at the desk with the **largest row** on that diagonal. For `d = 2` that is `(2, 0)`: then `(1, 1)`, then `(0, 2)`. Tokens `9 6 3`.
- **Odd `d`, down-left:** row goes up by 1, column goes down by 1. So it starts at the desk with the **largest column** on that diagonal. For `d = 3` that is `(0, 3)`: then `(1, 2)`, then `(2, 1)`. Tokens `4 7 10`.

The details that decide the output:

- **The hall need not be square.** `n` and `m` can be anything with `n · m ≤ 2 · 10^5`, including 1 row or 1 column.
- **We print 1 diagonal per line,** `n + m - 1` lines in total, tokens separated by spaces.
- **Tokens can repeat.** That does not matter: we print by position, not by value.

The shape of the solution, before we know it:

```
read the grid -> for d = 0 .. n + m - 2: find the start desk, walk the diagonal in its direction -> print it
```

> **Note:** When a grid problem talks about "diagonals", first decide which kind. Cells with the same `i + j` lie on a line from top-right to bottom-left (an anti-diagonal). Cells with the same `i - j` lie on a line from top-left to bottom-right. Here it is `i + j`.

### Questions about the input

- How big is the hall? **`n · m` at most 2 · 10^5.** It can be 1 × 200000, 200000 × 1, or anything in between.
- What are the tokens? **1 to 99.** They only need to be copied, never added.
- Is row 0 the first line? **Yes.** Row 0 is the front row, and column 0 is the left end of each line.

### Questions about the output

- How many lines? **Exactly `n + m - 1`.** Missing the last one is a classic slip.
- How long is a line? **Between 1 and `min(n, m)` tokens.** Short at the 2 corners, longest in the middle.
- How big is the output? **About as big as the input,** up to about 600 KB, so build it in 1 string.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's do a few cases by hand first.

**Example 1:** the 3 × 4 hall above → `1 / 2 5 / 9 6 3 / 4 7 10 / 11 8 / 12`.

**Why this example?** It is wider than it is deep. Diagonals 2 and 3 are full length (3 desks), and diagonals 4 and 5 are cut by the bottom wall: diagonal 4 starts at row 2, because there is no row 4.

**Example 2:** the 4 × 2 hall `1 2 / 3 4 / 5 6 / 7 8` → `1 / 2 3 / 5 4 / 6 7 / 8`.

**Why this example?** It is deeper than it is wide. Diagonal 3 would start at column 3 if we forgot the wall, but the hall has only columns 0 and 1. So the down-left walk must start at column `min(d, m - 1) = 1`, row `3 - 1 = 2`, token 6. A program that mixes up `n` and `m` goes wrong exactly here.

**Example 3:** the single row `7 8 9` → `7 / 8 / 9`.

**Why this example?** With 1 row, every diagonal has exactly 1 desk. It checks that `n + m - 1 = 3` lines come out, and that the walks stop at once.

Let's start from index 0 and walk Example 2 by hand, to see how the start of each diagonal is found. The hall has `n = 4` rows and `m = 2` columns, so `d` goes from 0 to `4 + 2 - 2 = 4`.

- `d = 0`, even: the largest row on it is `min(0, 3) = 0`, so start `(0, 0)`. Walk up-right: `(0, 0)` → next would be `(-1, 1)`, outside. Line: `1`.
- `d = 1`, odd: the largest column on it is `min(1, 1) = 1`, so start `(0, 1)`. Walk down-left: `(0, 1)`, `(1, 0)`, then `(2, -1)` is outside. Line: `2 3`.
- `d = 2`, even: start row `min(2, 3) = 2`, so `(2, 0)`. Walk up-right: `(2, 0)`, `(1, 1)`, then `(0, 2)` is outside (no column 2). Line: `5 4`.
- `d = 3`, odd: start column `min(3, 1) = 1`, so `(2, 1)`. Walk down-left: `(2, 1)`, `(3, 0)`, then `(4, -1)` is outside. Line: `6 7`.
- `d = 4`, even: start row `min(4, 3) = 3`, so `(3, 1)`. Walk up-right: `(3, 1)`, then `(2, 2)` is outside. Line: `8`.

That is the expected output.

Observations:

- **On a diagonal, knowing 1 coordinate gives the other:** `j = d - i`.
- **An up-right walk starts at the largest row that is still on the diagonal:** `i = min(d, n - 1)`. Rows stop at `n - 1`, so the row is capped by `n`.
- **A down-left walk starts at the largest column on the diagonal:** `j = min(d, m - 1)`. Columns stop at `m - 1`, so the column is capped by `m`.
- **Every walk stops when the next desk leaves the hall.** Up-right leaves through the top (`i < 0`) or the right (`j ≥ m`); down-left leaves through the bottom (`i ≥ n`) or the left (`j < 0`).

### Brute force

A simple and different way: **sort the desks into buckets by `i + j`.** Scan the hall row by row, top to bottom, and append each token to bucket `i + j`.

```
for i = 0 to n - 1:
    for j = 0 to m - 1:
        bucket[i + j].append(g[i][j])
for d = 0 to n + m - 2:
    if d is even: print bucket[d] reversed
    else:         print bucket[d]
```

Why does this work? Inside bucket `d`, the tokens arrive in the order of their rows, smallest row first. Smallest row first, on an anti-diagonal, means largest column first: that is the down-left order. So the odd buckets are already right, and the even buckets, which must go up-right (largest row first), are just reversed. This is our `brute.py`.

How slow is it? Every desk goes into 1 bucket and comes out once, so it is O(n · m), about 2 · 10^5 steps. That is fast. The cost is memory: the buckets hold a second copy of every token. It is a fine checker, and a neat idea, but it hides the geometry: you never say where a diagonal starts.

> **Note:** "Group by `i + j`" and "group by `i - j`" are the 2 standard tools for diagonals. Even when you do not use buckets, remember that 1 number names a whole diagonal.

### Optimal

We walk each diagonal directly, with no buckets. For each `d`, we need 2 things: **where it starts** and **when it stops**.

```
for d = 0 to n + m - 2:
    if d is even:                  // up-right
        i = min(d, n - 1)
        j = d - i
        while i >= 0 and j < m:
            print g[i][j]
            i = i - 1, j = j + 1
    else:                          // down-left
        j = min(d, m - 1)
        i = d - j
        while i < n and j >= 0:
            print g[i][j]
            i = i + 1, j = j - 1
    end the line
```

Let's check the 2 starts on Example 1, where `n = 3`, `m = 4`.

- `d = 2`, even: `i = min(2, 2) = 2`, `j = 0`. Start `(2, 0)`, token 9. Walk: 9, 6, 3, then `(-1, 3)` is outside. Correct.
- `d = 3`, odd: `j = min(3, 3) = 3`, `i = 0`. Start `(0, 3)`, token 4. Walk: 4, 7, 10, then `(3, 0)` is outside. Correct.
- `d = 4`, even: `i = min(4, 2) = 2`, `j = 2`. Start `(2, 2)`, token 11. Walk: 11, 8, then `(0, 4)` is outside. Correct.
- `d = 5`, odd: `j = min(5, 3) = 3`, `i = 2`. Start `(2, 3)`, token 12. Walk: 12, then `(3, 2)` is outside. Correct.

Is the start always inside the hall? For up-right, `i = min(d, n - 1)` is between 0 and `n - 1`. And `j = d - i`: if `d ≤ n - 1`, then `i = d` and `j = 0`; otherwise `i = n - 1` and `j = d - n + 1`, which is at most `(n + m - 2) - n + 1 = m - 1`. So `j` is between 0 and `m - 1`. The same argument with the roles of `n` and `m` swapped works for down-left. So the first desk is always real, and the loop condition keeps the rest inside.

**Why is it correct?** Each `d` from 0 to `n + m - 2` is visited once. For each, the walk starts at the end of the diagonal that the direction asks for (largest row for up-right, largest column for down-left), moves along the diagonal, since `i + j` stays `d`, and stops exactly when it leaves the hall. So it prints every desk of the diagonal, once, in the right order. Every desk `(i, j)` lies on exactly 1 diagonal, `d = i + j`, so every desk is printed exactly once overall.

Now the tempting wrong turns.

The first is to **never alternate**: walk every diagonal up-right, because the first walk was up-right and the loop "just repeats". On Example 1 diagonal 1 comes out `5 2` instead of `2 5`. **But this gives the wrong answer!** The zigzag is the point of the problem. The fix is the `if d % 2 == 0` that picks the direction. A good habit: when the statement says "alternate", find the 1 variable that decides the direction (here `d % 2`) and make sure it is used.

The second wrong turn is **mixing up `n` and `m` in the start.** The up-right start caps the row: `min(d, n - 1)`. The down-left start caps the column: `min(d, m - 1)`. It is easy to copy the first line and change only the variable name on the left, writing `j = min(d, n - 1)`. On a square hall, `n = m`, and every test passes. On Example 2 (`n = 4`, `m = 2`), diagonal 3 gets `j = min(3, 3) = 3`, but the hall has no column 3: the program reads past the end of row 0. In C++ that is undefined behaviour; it may print garbage or crash. On a wide hall like Example 1, `j = min(3, 2) = 2` starts the walk at `(1, 2)` and drops the token 4. The lesson: a row index is capped by the number of rows, a column index by the number of columns. Say it out loud, and test a non-square hall both ways round.

The third wrong turn is **missing the last diagonal.** The diagonals are numbered 0 to `n + m - 2`, so the loop is `d <= n + m - 2`, or `d < n + m - 1`. Writing `d < n + m - 2` drops the last line, the back-right desk alone. It is easy to miss on a big test, because only 1 token is missing. Count the lines: there must be `n + m - 1`.

> **Note:** For "number of diagonals" problems, check 2 tiny halls: 1 × 1 has 1 diagonal, and 1 × `m` has `m`. The formula `n + m - 1` gives both. If your loop gives something else, its bound is off by 1.

**C++: each diagonal is 1 `while` loop.**

```cpp
for (int d = 0; d <= n + m - 2; d++) {
    vector<int> line;
    if (d % 2 == 0) {
        int i = min(d, n - 1), j = d - i;
        while (i >= 0 && j < m) line.push_back(g[i--][j++]);
    } else {
        int j = min(d, m - 1), i = d - j;
        while (i < n && j >= 0) line.push_back(g[i++][j--]);
    }
    // append line to the output, then '\n'
}
```

`g[i--][j++]` reads the cell first and then moves, so the loop is short. The full program writes it in 3 lines, which is easier to follow on a first read.

**Java: the same with `Math.min`.**

```java
for (int d = 0; d <= n + m - 2; d++) {
    StringBuilder line = new StringBuilder();
    if (d % 2 == 0) {
        int i = Math.min(d, n - 1), j = d - i;
        while (i >= 0 && j < m) {
            if (line.length() > 0) line.append(' ');
            line.append(g[i][j]);
            i--;
            j++;
        }
    } else {
        int j = Math.min(d, m - 1), i = d - j;
        while (i < n && j >= 0) {
            if (line.length() > 0) line.append(' ');
            line.append(g[i][j]);
            i++;
            j--;
        }
    }
    out.append(line).append('\n');
}
```

The whole output goes into 1 `StringBuilder`. With up to 2 · 10^5 tokens, printing them one by one with `System.out.print` would be much slower.

## Writing The Solution

If the start of each walk is clear, this part is short. Sanity checks first:

- Does `d` run from 0 to `n + m - 2` inclusive?
- Is the direction picked by `d % 2`: even up-right, odd down-left?
- Is the up-right start row capped by `n - 1` and the down-left start column capped by `m - 1`?
- Does each walk stop as soon as the cell leaves the hall?
- On a 4 × 2 and a 2 × 4 hall, does every token appear exactly once?
- Is the output built in 1 string?

[[code-tabs]]

All 5 programs loop over `d`, compute the start from `min`, and walk with 1 loop. The C version prints straight away with `printf`, putting a space before every token except the first of a line. The JavaScript version never turns the tokens into numbers: it copies the text of each token, which prints the same.

## Testing / Reflection

Let's run the code on Example 1 and watch each diagonal find its start.

[[visual:zigzag-diagonal-dry-run]]

The even diagonals start at the lowest desk they have (row 0, then row 2, then row 2), and the odd ones at the rightmost desk (column 1, then column 3, then column 3). Each line is 1 short walk.

**Time complexity:** O(n · m). Each desk is printed once, and each diagonal costs O(1) extra for its start and its line break. With `n + m - 1 ≤ n · m + 1` diagonals, the total is O(n · m), about 2 · 10^5 steps.

**Space complexity:** O(n · m) for the grid and the output text, and O(1) extra for the walk. The bucket brute force keeps a second copy of the tokens.

Interesting observations:

- **1 number names a diagonal:** `i + j` for this kind, `i - j` for the other kind.
- **The start of a walk is the only tricky part.** `min(d, n - 1)` for a row, `min(d, m - 1)` for a column.
- **A square hall hides the `n` / `m` mix-up.** Only a non-square test, in both shapes, catches it.
- **The number of diagonals is `n + m - 1`,** not `n + m` and not `max(n, m)`.
- **The bucket idea and the walk idea give the same order,** because filling buckets row by row is already the down-left order.

How we tested it:

- The bucket brute force checked every small test.
- Every test with 2 or more desks on a diagonal catches a program that never alternates.
- Halls with more rows than columns (5 × 2, 7 × 3, 2000 × 100) catch a down-left start capped by `n`; halls with more columns catch it from the other side.
- Every test catches a missing last diagonal, because the back-right desk is always alone on its line.
- Single rows and single columns check that the walks stop at once.
- A 300 × 666 hall with 2-digit tokens gives the largest output.

Common mistakes:

- Using the same direction for every diagonal.
- Capping the column with `n - 1` or the row with `m - 1`.
- Looping `d < n + m - 2` and losing the last line.
- Starting every diagonal at row 0 or column 0 and walking until the end of the hall; on a non-square hall such a walk starts outside.
- Printing a trailing space or an empty line; build each line with spaces only between tokens.

Related problems in this chapter: `spiral-kth-cell` (another fixed walk over the grid, with 4 boundaries), `rotate-anticlockwise-in-place` (moving tiles by a formula on `i` and `j`), `diagonal-sort-matrix` (the other kind of diagonal, `i - j` constant, each sorted on its own) and `sorted-grid-search-steps` (a walk that changes `i` and `j` 1 step at a time).

Interview follow-ups:

- **What if every diagonal must go up-right?** Drop the `if`: use the up-right walk for every `d`.
- **What if you need the other diagonals, top-left to bottom-right?** Use `k = j - i`, from `-(n - 1)` to `m - 1`. A diagonal with `k ≥ 0` starts at `(0, k)`, one with `k < 0` starts at `(-k, 0)`, and the walk adds 1 to both `i` and `j`.
- **What if you must print it as 1 line, all diagonals in a row?** Same walk, but put a space instead of a line break between diagonals.
- **What if the grid is huge but you need only the token at position `p` of the zigzag?** Count the length of each diagonal (`min(d + 1, n, m, n + m - 1 - d)`) to skip whole diagonals, then step inside 1 diagonal. That is O(n + m) instead of O(n · m).
- **What if the grid is jagged, rows of different lengths?** The bucket brute force still works; the start formula does not, because `m` is no longer 1 number.

**Revision card:** diagonals `d = 0 .. n + m - 2`; even `d` up-right from `i = min(d, n - 1)`, `j = d - i`; odd `d` down-left from `j = min(d, m - 1)`, `i = d - j`; walk while inside; `n + m - 1` lines.

**A diagonal is just `i + j = d`: pick the direction with `d % 2`, start at the end the direction needs, cap rows by `n` and columns by `m`, and count `n + m - 1` lines.**
