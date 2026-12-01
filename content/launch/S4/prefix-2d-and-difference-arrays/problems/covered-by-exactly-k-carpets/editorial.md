## Problem

**A yard has `n` rows and `m` columns of cells. `k` sheets are thrown on it; sheet `s` covers the rectangle from row `r1`, column `c1` to row `r2`, column `c2`. Given `t`, print how many cells lie under exactly `t` sheets, and how many cells lie under at least 1 sheet.**

```
Input:
3 4 3 2
1 1 2 2
2 2 3 4
1 2 2 3

Output:
2 10
```

The number of sheets on each cell is `1 2 1 0` in row 1, `1 3 2 1` in row 2 and `0 1 1 1` in row 3. Exactly 2 sheets lie on cells (1, 2) and (2, 3), so the first number is 2. Only 2 of the 12 cells are bare, so `12 - 2 = 10` cells are covered.

## Understand The Problem

Let's not jump to code. The task has 2 halves that are easy to blur: **building** how many sheets lie on each cell, and **counting** cells by that number. The first half is the same as in `carpet-layers-grid`; the second half is where this problem sets its traps. Let's name the pieces.

- **The cover count of a cell:** how many of the `k` sheets contain it. Call it `cover[i][j]`. It is 0 for a bare cell.
- **The first answer:** the number of cells with `cover[i][j] = t`. Exactly `t`, not `t` or more.
- **The second answer:** the number of cells with `cover[i][j] ≥ 1`. That is the same as `n · m` minus the bare cells.

Here is Sample 1 as a grid of cover counts:

| | col 1 | col 2 | col 3 | col 4 |
|---|---|---|---|---|
| row 1 | 1 | 2 | 1 | 0 |
| row 2 | 1 | 3 | 2 | 1 |
| row 3 | 0 | 1 | 1 | 1 |

With `t = 2` we look for the 2s: there are 2 of them. Cell (2, 2) holds 3, and 3 is more than 2, but "exactly 2" does not include it. The 0s are the bare cells: 2 of them, so 10 cells are covered.

> **Note:** When a task says "exactly", say it back to the interviewer with a number: "a cell under 3 sheets does not count for `t = 2`, right?". Most wrong answers on this kind of problem come from reading "exactly" as "at least" or the other way round, and both versions give the same output on many small inputs.

The shape of the solution, before we know it:

```
read n, m, k, t -> record each sheet cheaply -> build every cover count once -> count == t and >= 1 -> print 2 numbers
```

### Questions about the input

- How big is the yard? **Up to 1000 by 1000,** so up to `10^6` cells.
- How many sheets? **Up to 10^5.**
- Can a sheet be 1 cell, or the whole yard? **Yes and yes.**
- Can sheets overlap or repeat? **Yes.** Each copy counts.
- What values can `t` take? **From 0 to `k`.** `t = 0` is allowed, and `t = k` is allowed.
- Is every cell of a sheet inside the yard? **Yes:** `1 ≤ r1 ≤ r2 ≤ n` and `1 ≤ c1 ≤ c2 ≤ m`, corners included.

### Questions about the output

- What is printed? **1 line with 2 numbers.**
- Can the first number be 0? **Yes,** when no cell has exactly `t` sheets. That is not an error; we print 0.
- Can the second number be 0? **No.** There is at least 1 sheet and it covers at least 1 cell.
- How big can they get? At most `n · m = 10^6`. A cover count is at most `k = 10^5`. Both fit in an `int`; we use 64 bits for the totals anyway, because it costs nothing.
- What does `t = 0` mean? **The first number counts the bare cells.** Then the 2 numbers add up to exactly `n · m`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's count a few yards by hand.

**Example 1:** Sample 1, the 3 by 4 yard with 3 sheets and `t = 2` → `2 10`.

**Why this example?** It has cells with 0, 1, 2 and 3 sheets, so "exactly 2" and "at least 2" give different answers (2 and 3). One sheet stops before the last row and column, so its 4th corner lands on a real cell, and one sheet reaches the last row and the last column. It is 12 cells, small enough to check by eye.

**Example 2:** a 2 by 3 yard, 1 sheet over row 1, `t = 0` → `3 3`.

**Why this example?** It is the `t = 0` case. The first number now counts bare cells, and the 2 numbers add up to the 6 cells of the yard. It also checks that a sheet reaching the last column is handled.

**Example 3:** a 2 by 2 yard with 3 sheets: the whole yard, cell (1, 1) and cell (2, 2), `t = 3` → `0 4`.

**Why this example?** There are 3 sheets, but no cell is under all 3. The answer to the first question is 0, which is a valid answer, not a missing one.

**Example 4:** a 5 by 5 yard with 3 nested sheets, `1 1 5 5`, `2 2 4 4` and `3 3 3 3`, `t = 2` → `8 25`.

**Why this example?** The cover counts form rings: 1 on the outer ring of 16 cells, 2 on the middle ring of 8 cells, 3 in the centre. "Exactly 2" picks only the middle ring. "At least 2" would also take the centre and give 9.

Let's start with the obvious way on Example 1, from the first sheet:

- Sheet 1 covers rows 1 to 2, columns 1 to 2: add 1 to `(1, 1)`, `(1, 2)`, `(2, 1)`, `(2, 2)`.
- Sheet 2 covers rows 2 to 3, columns 2 to 4: add 1 to 6 cells. `(2, 2)` becomes 2.
- Sheet 3 covers rows 1 to 2, columns 2 to 3: add 1 to 4 cells. `(1, 2)` becomes 2, `(2, 2)` becomes 3, `(1, 3)` becomes 1, `(2, 3)` becomes 2.

Then count. The cells equal to 2 are `(1, 2)` and `(2, 3)`: 2 cells. The cells equal to 0 are `(1, 4)` and `(3, 1)`: 2 cells, so `12 - 2 = 10` are covered.

Observations:

- **Once the cover grid exists, both answers are 1 pass.** Look at every cell once, compare with `t`, compare with 0. That is O(n · m), and we cannot avoid it: any cell could change the answer.
- **The cost is in building the grid.** Laying a sheet cell by cell costs its area, and a sheet can be the whole yard.
- **Every sheet adds the same amount, 1, to a rectangle.** That is a rectangle range update, exactly what a 2D difference array is for.
- **"Exactly `t`" is not monotone.** A cell under more sheets is not "more exactly `t`". So no shortcut like "count the big rectangles" works; we need the true count of each cell.

**A wrong turn first.** It is tempting to count "cells with at least `t` sheets", because covering feels like "enough sheets". On Example 1 that gives `(1, 2)`, `(2, 2)` and `(2, 3)`: 3 cells. **But this gives the wrong answer!** The answer is 2: cell (2, 2) has 3 sheets, not 2. **Lesson: write the condition as code before you count: `cover == t`, not `cover >= t`.** The 2 are related, though: exactly `t` = (at least `t`) minus (at least `t + 1`). That is handy when a problem asks for both.

**A second wrong turn.** With `t = 0` it is tempting to count over the whole array, spare row and column included, because "they are 0 too". On Example 2 the array is 4 by 5 with its padding. A loop that runs to row 3 and column 4 also visits the spare row 3 (4 cells) and the spare column 4 (2 more cells), and all 6 hold 0: the first number becomes 9 instead of 3. **Lesson: the padding is a tool for the formulas, not part of the yard. Count only rows 1 to `n` and columns 1 to `m`.**

### Brute force

Lay every sheet cell by cell, then count:

```
cover = n x m zeros
for each sheet (r1, c1, r2, c2):
    for r = r1 .. r2:
        for c = c1 .. c2:
            cover[r][c] += 1
exact = number of cells with cover == t
covered = number of cells with cover > 0
```

It is clearly correct. How slow is it? A sheet can cover all `10^6` cells, and there can be `10^5` sheets: up to `10^11` additions. Our largest tests have about `7 · 10^4` sheets that each cover almost the whole yard, about `7 · 10^10` additions; the C++ version runs for more than 20 seconds against a 1 second limit. Even the tests with random rectangles, whose average area is about a ninth of the yard, need billions of additions.

Where is the waste? Inside a sheet every cell gets the same `+1`. Only the edges of the sheet are interesting, and those edges are described by 4 numbers, not by `10^6` cells.

### Better

Split each sheet into rows and use a 1D difference array in each row: for every row `r` from `r1` to `r2`, mark `+1` at `(r, c1)` and `-1` at `(r, c2 + 1)`. At the end, a running sum along each row turns the marks into cover counts.

```
for each sheet (r1, c1, r2, c2):
    for r = r1 .. r2:
        diff[r][c1] += 1
        diff[r][c2 + 1] -= 1
for each row r: running sum from left to right, then count
```

Each sheet now costs `2 · (r2 - r1 + 1)` steps, at most 2000. For `10^5` sheets that is up to `2 · 10^8` steps, plus `10^6` for the running sums. In C++ that runs in a fraction of a second; in Python it is far too slow. And the marks still repeat down every row of the sheet: the `+1`s form a vertical run in column `c1`, and the `-1`s form a vertical run in column `c2 + 1`. A vertical run of equal values is itself a range, so the difference trick applies again.

### Optimal

Apply the difference trick down the columns too. The run of `+1` in column `c1`, rows `r1` to `r2`, becomes `+1` at row `r1` and `-1` at row `r2 + 1`. The run of `-1` in column `c2 + 1` becomes `-1` at row `r1` and `+1` at row `r2 + 1`. So each sheet needs only 4 marks in a grid `D`:

```
D[r1][c1]         += 1
D[r1][c2 + 1]     -= 1
D[r2 + 1][c1]     -= 1
D[r2 + 1][c2 + 1] += 1
```

Then the 2D prefix sum undoes both difference steps at once, and every cell holds its cover count:

```
D[i][j] = D[i][j] + D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1]
```

for `i = 1..n` and `j = 1..m`, row by row. Right after a cell is finished we can test it: `D[i][j] == t` adds 1 to the first answer, and `D[i][j] > 0` adds 1 to the second. We never need the whole finished grid at once.

**Why do the 4 marks give exactly 1 inside and 0 outside?** After the prefix sum, a mark at `(a, b)` reaches every cell `(i, j)` with `i ≥ a` and `j ≥ b`. A cell inside the sheet is reached only by the `+1` at `(r1, c1)`: total 1. A cell to the right of the sheet, in its rows, is reached by `+1` and by the `-1` at `(r1, c2 + 1)`: total 0. A cell below it, in its columns, is reached by `+1` and by the `-1` at `(r2 + 1, c1)`: total 0. A cell below and to the right is reached by all 4: `+1 - 1 - 1 + 1 = 0`. **The 4th mark is the one that makes that last total 0; with a wrong sign it would be -2.** And cells above or to the left are reached by nothing.

Let's walk Example 1. `D` has rows 0 to 4 and columns 0 to 5. The marks of the 3 sheets:

- Sheet 1, `1 1 2 2`: `+1` at `D[1][1]` and `D[3][3]`, `-1` at `D[1][3]` and `D[3][1]`.
- Sheet 2, `2 2 3 4`: `+1` at `D[2][2]` and `D[4][5]`, `-1` at `D[2][5]` and `D[4][2]`.
- Sheet 3, `1 2 2 3`: `+1` at `D[1][2]` and `D[3][4]`, `-1` at `D[1][4]` and `D[3][2]`.

Rows 1 to 4 of `D` now hold (columns 1 to 5):

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| row 1 | 1 | 1 | -1 | -1 | 0 |
| row 2 | 0 | 1 | 0 | 0 | -1 |
| row 3 | -1 | -1 | 1 | 1 | 0 |
| row 4 | 0 | -1 | 0 | 0 | 1 |

The 2D prefix sum, row by row, with the counts after each row:

- Row 1: `D[1][1] = 1`, `D[1][2] = 1 + 1 + 0 - 0 = 2`, `D[1][3] = -1 + 2 + 0 - 0 = 1`, `D[1][4] = -1 + 1 + 0 - 0 = 0`. Row 1 is `1 2 1 0`: one 2, three covered cells. Counts: 1 and 3.
- Row 2: `D[2][1] = 0 + 0 + 1 - 0 = 1`, `D[2][2] = 1 + 1 + 2 - 1 = 3`, `D[2][3] = 0 + 3 + 1 - 2 = 2`, `D[2][4] = 0 + 2 + 0 - 1 = 1`. Row 2 is `1 3 2 1`: one 2, four covered. Counts: 2 and 7.
- Row 3: `D[3][1] = -1 + 0 + 1 - 0 = 0`, `D[3][2] = -1 + 0 + 3 - 1 = 1`, `D[3][3] = 1 + 1 + 2 - 3 = 1`, `D[3][4] = 1 + 1 + 1 - 2 = 1`. Row 3 is `0 1 1 1`: no 2, three covered. Counts: 2 and 10.

The program prints `2 10`, as expected. Row 4 and column 5 are never computed or counted.

See what a wrong sign at the 4th corner does here. If sheet 1 wrote `-1` at `D[3][3]`, that cell would hold -1 instead of 1, and cells (3, 3) and (3, 4) would come out 2 lower: `-1` and `-1`. The first answer stays 2 by luck, but the second falls from 10 to 8. A grid of cover counts with negative values is a sure sign of a sign slip.

> **Note:** Size `D` as `(n + 2) x (m + 2)`. Row 0 and column 0 are the zeros the prefix formula reads at the top and left edges. Row `n + 1` and column `m + 1` catch the marks of sheets that reach the last row or column. Those spare cells always end at 0, so **they must never be counted**; with `t = 0` they would all look like bare cells.

**C++.**

```cpp
vector<vector<int>> D(n + 2, vector<int>(m + 2, 0));
// for each sheet (r1, c1, r2, c2):
D[r1][c1] += 1;
D[r1][c2 + 1] -= 1;
D[r2 + 1][c1] -= 1;
D[r2 + 1][c2 + 1] += 1;
// after all sheets:
long long exact = 0, covered = 0;
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++) {
        D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
        if (D[i][j] == t) exact++;
        if (D[i][j] > 0) covered++;
    }
```

The grid has about `10^6` `int`s, 4 MB, well inside 256 MB. The counting sits inside the prefix loop, so the grid is read once.

**Java.**

```java
int[][] D = new int[n + 2][m + 2];
// for each sheet (r1, c1, r2, c2):
D[r1][c1] += 1;
D[r1][c2 + 1] -= 1;
D[r2 + 1][c1] -= 1;
D[r2 + 1][c2 + 1] += 1;
// after all sheets:
long exact = 0, covered = 0;
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++) {
        D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
        if (D[i][j] == t) exact++;
        if (D[i][j] > 0) covered++;
    }
```

The loops run from 1 to `n` and 1 to `m`, never to `n + 1` or `m + 1`. That 1 detail is the difference between a correct program and one that fails every test with `t = 0`.

**The Python version is different on purpose.** A pure Python double loop over `10^6` cells takes about a second. The Python reference does each row with library calls instead: `accumulate` gives the running sum along the row, and adding the finished row above gives the 2D prefix sum, because `cover[i][j] = (D[i][1] + ... + D[i][j]) + cover[i - 1][j]`. Then `count(t)` and `count(0)` on the row are fast built-ins. It is the same formula in 2 steps.

**Complexity boxes.** The brute force is O(k · n · m). The better way is O(k · n + n · m). The 4 marks make it O(k + n · m). Can we do better? No: we read `4k` numbers, and every one of the `n · m` cells must be looked at, because any of them could be the one with exactly `t` sheets.

## Writing The Solution

If the 4 marks and the counting rule are clear, the code is short. Sanity checks first:

- Is `D` of size `(n + 2) x (m + 2)`, all zeros?
- Are the signs `+1, -1, -1, +1` at `(r1, c1)`, `(r1, c2 + 1)`, `(r2 + 1, c1)`, `(r2 + 1, c2 + 1)`?
- Does the prefix pass run `i` from 1 to `n` in the outer loop and `j` from 1 to `m` inside?
- Is the first count `== t`, not `>= t`?
- Is the second count `> 0`, so that it works for every `t`, including `t = 0`?
- Are only rows 1 to `n` and columns 1 to `m` counted?
- Are the 2 numbers printed on 1 line, separated by 1 space?

**About the input size.** The largest tests have about `7 · 10^4` sheet lines, close to 900 KB. So C++ turns off stream syncing with `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java reads with the small `In` class. The output is tiny, so printing needs no care.

**Test it against the brute force.** A stress script with yards up to 6 by 6, a few random sheets and a random `t` from 0 to `k` catches every bug in this problem within seconds. Pick `t` as the cover count of a random cell most of the time; a random `t` alone often has 0 matching cells and then hides the "at least" bug. Make sure `t = 0` comes up often too, or the counted padding goes unnoticed.

[[code-tabs]]

The C++ and Java versions match step by step: read the sizes, put 4 marks per sheet, then run the 2D prefix sum row by row and add each row's 2 counts to the totals. The Python version builds each row with `accumulate` and counts it with `count`, as explained above. The C version keeps `D` in 1 flat array and reaches the 3 neighbours with pointer offsets `-1`, `-W` and `-W - 1`, where `W = m + 2`. JavaScript does the same with an `Int32Array`.

## Testing / Reflection

Let's run the code on Sample 1. First the 3 sheets put their marks in `D`. Then each row gets its 2D prefix sum, and the 2 counts grow.

[[visual:tarpaulin-count-dry-run]]

The rows come out `1 2 1 0`, `1 3 2 1` and `0 1 1 1`. The count of cells with exactly 2 sheets goes 1, 2, 2, and the count of covered cells goes 3, 7, 10. The program prints `2 10`.

**Time complexity:** O(1) per sheet for the 4 marks, and O(n · m) for the prefix pass with the counting: O(k + n · m) in all. For `k = 10^5` and a 1000 by 1000 yard that is about `1.4 · 10^6` simple steps, against up to `10^11` for laying sheets cell by cell.

**Space complexity:** O(n · m) for `D`. We test each cell as soon as it is final, so no second grid is needed.

Interesting observations:

- **Build first, count second.** The difference array gives every cell's cover count; after that, any question about single cells ("exactly `t`", "at least 1", "the most covered cell") is 1 pass.
- **A difference array with `v = 1` counts layers.** The same 4 marks that add thickness in `carpet-layers-grid` count how many rectangles contain each cell here.
- **"Exactly" and "at least" are linked.** Exactly `t` = at least `t` minus at least `t + 1`. A histogram of cover counts answers all of them at once.
- **Padding is invisible in the answer.** It exists so the formulas need no `if`, and the counting must skip it.
- **`t = 0` turns the question around.** It counts bare cells, and then the 2 answers add up to `n · m`, which is a free self-check.

How we tested it:

- The brute force, laying every sheet, checked every small test.
- Sample 1 and nested sheets give cells under more than `t` sheets, which catches counting `>= t`.
- Sheets in the middle of the yard catch a wrong sign at any corner, because the region below and to the right is real.
- Tests with `t = 0` catch counting the spare row and column.
- Tests where no cell has exactly `t` sheets check that 0 is printed.
- Yards of 1 row and 1 column, sheets on the last row and column, and whole-yard sheets check the borders.
- About `7 · 10^4` sheets that each cover almost a 1000 by 1000 yard catch laying sheets cell by cell.

Common mistakes:

- Counting `cover >= t` instead of `cover == t`.
- A wrong sign at 1 of the 4 corners, often the last one.
- Counting over the whole padded array, which breaks `t = 0`.
- An array of size `(n + 1) x (m + 1)` or `n x m`, which has no room for `r2 + 1 = n + 1`.
- Computing "covered" as "exactly 1", which misses every cell under 2 or more sheets.
- A pure Python double loop over `10^6` cells, which is slow; use row-wise built-ins.

Related problems in this chapter: `carpet-layers-grid` (the same 4 marks with a thickness `v`, printing the whole grid), `meeting-room-peak` (the 1D version of cover counts: how many bookings overlap at the busiest moment) and `remove-one-booking-max-free` (cover counts of days in 1D, where the days that exactly 1 booking covers decide which booking to remove).

Interview follow-ups:

- **What if there are many values of `t` to answer?** Build a histogram `cnt[c]` = number of cells with cover `c`, in the same pass. Each `t` is then `cnt[t]` in O(1), and "at least `t`" is a suffix sum of `cnt`.
- **What if you must print the cells, not just count them?** The same pass can list every `(i, j)` with `cover == t`; the output size then depends on the answer.
- **What if the yard is 10^9 by 10^9?** Compress the coordinates: only `r1`, `r2 + 1`, `c1` and `c2 + 1` matter. Each compressed cell is a block of real cells, so add its area, not 1, when it matches.
- **What if sheets have weights and the question is "cells with total weight exactly `t`"?** Put `v` instead of 1 in the 4 marks; everything else stays the same.
- **What if sheets are added and removed while questions come in?** A single prefix pass at the end no longer works; a 2D Fenwick tree gives the cover count of 1 cell in O(log n · log m), but counting all cells equal to `t` then needs a different structure.

**Revision card:** 4 marks per sheet (`+1, -1, -1, +1`), 1 2D prefix pass, then count `== t` and `> 0` over rows 1 to `n` and columns 1 to `m` only; O(k + n · m).

**When a question asks how many cells have some exact cover count, first build every cover count with a difference array, then answer the question with 1 honest pass, and write the condition exactly as the question says it.**
