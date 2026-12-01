## Problem

**A floor has `n` rows and `m` columns of tiles. `k` carpets are laid on it; carpet `t` covers the rectangle from row `r1`, column `c1` to row `r2`, column `c2`, and adds `v` millimetres to every tile inside. Print the total thickness of every tile.**

```
Input:
3 4 3
1 1 2 3 2
2 2 3 4 1
3 1 3 1 5

Output:
2 2 2 0
2 3 3 1
5 1 1 1
```

Carpet 1 adds 2 to rows 1 to 2, columns 1 to 3. Carpet 2 adds 1 to rows 2 to 3, columns 2 to 4. Carpet 3 adds 5 to the single tile (3, 1). Tile (2, 2) is under carpets 1 and 2, so it is `2 + 1 = 3`. Tile (1, 4) is under no carpet, so it is 0.

## Understand The Problem

Let's not jump to code. A grid problem has more places to slip than an array problem: 2 indexes instead of 1, 4 borders instead of 2, and an output that is a whole picture, not 1 number. So let's read the task slowly.

- **The input is a list of rectangles with a weight.** Each line `r1 c1 r2 c2 v` says "add `v` to every tile from `(r1, c1)` to `(r2, c2)`". Both corners are included: the carpet covers `r2 - r1 + 1` rows and `c2 - c1 + 1` columns.
- **The carpets only add.** No carpet is ever taken away, and the order does not matter: adding 2 then 1 gives the same tile as adding 1 then 2.
- **The output is the whole floor.** `n` lines, each with `m` numbers. A tile with no carpet prints 0, and it must still be printed.

Here is Sample 1 drawn as a floor, 1 carpet at a time. The cells show the thickness after each carpet:

| after | row 1 | row 2 | row 3 |
|---|---|---|---|
| carpet 1 | 2 2 2 0 | 2 2 2 0 | 0 0 0 0 |
| carpet 2 | 2 2 2 0 | 2 3 3 1 | 0 1 1 1 |
| carpet 3 | 2 2 2 0 | 2 3 3 1 | 5 1 1 1 |

The last row of the table is the answer.

> **Note:** In an interview, ask 2 things about any rectangle input before you write code: "are the corners included?" and "are the rows and columns numbered from 0 or from 1?". Here both corners are included and both start at 1. A wrong guess on either one shifts every carpet by 1 tile, and every test fails.

The shape of the solution, before we know it:

```
read n, m, k -> record each carpet cheaply -> build the floor once -> print n lines of m numbers
```

We do not know yet what "record cheaply" means. That is the whole problem.

### Questions about the input

- How big is the floor? **Up to 350 by 350,** so up to `122,500` tiles.
- How many carpets? **Up to 10^5.**
- Can a carpet be 1 tile? **Yes,** when `r1 = r2` and `c1 = c2`.
- Can a carpet be the whole floor? **Yes,** `1 1 n m`.
- Can carpets overlap, or repeat exactly? **Yes and yes.** Their thicknesses add up.
- How thick is a carpet? **From 1 to 1000.** Never 0, never negative.
- Can the floor be 1 row or 1 column? **Yes.** Then the problem is a plain 1D range update.

### Questions about the output

- How many numbers? **`n · m`,** in `n` lines.
- Can a tile be 0? **Yes,** when no carpet covers it.
- How big can a tile get? At most `10^5` carpets of `1000` each: `10^8`. That fits in an `int` (up to `2,147,483,647`) with room to spare, so 32 bits are enough here.
- How big is the output? Up to `122,500` numbers. Printing them one call at a time is slow in C++ and Java, so we collect the whole floor in 1 string and print it once.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few floors by hand.

**Example 1:** Sample 1, the 3 by 4 floor with 3 carpets → `2 2 2 0 / 2 3 3 1 / 5 1 1 1`.

**Why this example?** It has a carpet in the top-left corner that stops before the last row and column, a carpet that reaches both the last row and the last column, a 1-tile carpet, an overlap, and a tile with no carpet. Almost every border case shows up on 12 tiles, which is small enough to keep in your head.

**Example 2:** a 2 by 2 floor with 2 carpets that both cover the whole floor, 3 mm and 4 mm → `7 7 / 7 7`.

**Why this example?** Every carpet touches all 4 walls. Any trick that writes a mark "just past" a carpet writes it outside the floor here. If the array has no room past the last row and column, this is where it breaks.

**Example 3:** a 1 by 5 floor, carpets `1 2 1 4 10` and `1 4 1 5 1` → `0 10 10 11 1`.

**Why this example?** With 1 row, the 2D problem is the 1D problem. If you know the 1D difference array, you can check your 2D idea against it here.

**Example 4:** a 4 by 4 floor with the single carpet `2 2 3 3 7` → `0 0 0 0 / 0 7 7 0 / 0 7 7 0 / 0 0 0 0`.

**Why this example?** The carpet floats in the middle, with real tiles on all 4 sides of it, including the tile `(4, 4)` diagonally below and to the right. That tile is where a forgotten corner shows up.

Let's start with the obvious way on Example 1, carpet by carpet, from the first tile:

- Carpet 1: rows 1 to 2, columns 1 to 3. Add 2 to `(1, 1)`, `(1, 2)`, `(1, 3)`, `(2, 1)`, `(2, 2)`, `(2, 3)`. That is 6 additions.
- Carpet 2: rows 2 to 3, columns 2 to 4. Add 1 to 6 tiles: `(2, 2)` becomes `2 + 1 = 3`, `(2, 3)` becomes 3, `(2, 4)` becomes 1, and `(3, 2)`, `(3, 3)`, `(3, 4)` become 1.
- Carpet 3: add 5 to `(3, 1)`. 1 addition.

13 additions in all, and we get the answer. On a small floor this is fine.

Observations:

- **The work of painting is the area.** A carpet of `a` rows and `b` columns costs `a · b` additions. Big carpets are expensive, small ones are cheap.
- **The answer needs at least `n · m` steps.** We must print every tile, so no solution can be faster than the size of the floor. The goal is to make each carpet cheap, not the printing.
- **Order does not matter.** Additions commute, so we may record all carpets first and build the floor at the end. That freedom is what makes a difference array possible.
- **A carpet is a range in 2 directions.** In each covered row it is the column range `c1..c2`, and it covers the rows `r1..r2`.

### Brute force

Paint every carpet tile by tile:

```
floor = n x m zeros
for each carpet (r1, c1, r2, c2, v):
    for r = r1 .. r2:
        for c = c1 .. c2:
            floor[r][c] += v
print floor
```

It is clearly correct: every tile gets exactly the thickness of the carpets that cover it.

How slow is it? A carpet can cover the whole floor, `350 · 350 = 122,500` tiles, and there can be `10^5` carpets. That is about `1.2 · 10^10` additions. Our largest tests have about `6 · 10^4` carpets that each cover almost the whole floor, about `7 · 10^9` additions; the Java version runs for more than 6 seconds against a 2 second limit. It is a good checker for small tests and nothing more.

Where is the waste? A big carpet touches 122,500 tiles, but it is described by only 5 numbers. We spend work on its inside, where nothing interesting happens: every inside tile gets the same `+v`. The only places where the thickness changes are the edges of the carpet.

### Better

We know a tool for "add `v` to a range" from 1D: the **difference array**. To add `v` to positions `l..r` of a row, write `+v` at `l` and `-v` at `r + 1`. After all updates, a running sum from the left turns the marks into the real values: the `+v` is carried along the row and the `-v` cancels it right after the range ends.

Let's check on Example 3, the 1-row floor. Columns 1 to 5, plus a spare column 6:

- Carpet `1 2 1 4 10`: `+10` at column 2, `-10` at column 5.
- Carpet `1 4 1 5 1`: `+1` at column 4, `-1` at column 6.

The marks are `0 10 0 1 -10 -1`. The running sum is `0 10 10 11 1 0`. The first 5 numbers are the answer, `0 10 10 11 1`, and the spare column ends at 0, as it should.

So a carpet on a 2D floor can be split into rows: for each row `r` from `r1` to `r2`, mark `+v` at `(r, c1)` and `-v` at `(r, c2 + 1)`. At the end, take a running sum along each row.

```
diff = n x (m + 2) zeros
for each carpet (r1, c1, r2, c2, v):
    for r = r1 .. r2:
        diff[r][c1] += v
        diff[r][c2 + 1] -= v
for each row r: running sum from left to right
```

Each carpet now costs `2 · (r2 - r1 + 1)` steps instead of its area: at most `700`. For `10^5` carpets that is `7 · 10^7` steps, plus `n · m` for the running sums. **At these limits this is fast enough.** But it is still linear in the height of each carpet, and it hides a pattern we can use. Look at what the marks of 1 carpet look like:

| | col `c1` | col `c2 + 1` |
|---|---|---|
| row `r1` | `+v` | `-v` |
| row `r1 + 1` | `+v` | `-v` |
| ... | ... | ... |
| row `r2` | `+v` | `-v` |

The `+v` marks form a **vertical range** in column `c1`, rows `r1` to `r2`. The `-v` marks form another vertical range in column `c2 + 1`. And a vertical range of equal values is exactly what a 1D difference array stores in 2 marks.

### Optimal

Apply the difference trick a second time, down the columns. The vertical run of `+v` in column `c1` becomes `+v` at row `r1` and `-v` at row `r2 + 1`. The vertical run of `-v` in column `c2 + 1` becomes `-v` at row `r1` and `+v` at row `r2 + 1`. That is 4 marks for the whole carpet:

```
D[r1][c1]         += v
D[r1][c2 + 1]     -= v
D[r2 + 1][c1]     -= v
D[r2 + 1][c2 + 1] += v
```

To turn the marks back into thicknesses, we undo both difference steps: a running sum down the columns and a running sum along the rows. Doing both at once is the **2D prefix sum**:

```
D[i][j] = D[i][j] + D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1]
```

for `i = 1..n` and `j = 1..m`, in that order, so that `D[i][j - 1]`, `D[i - 1][j]` and `D[i - 1][j - 1]` are already finished when we need them. The `- D[i - 1][j - 1]` is the same inclusion-exclusion as in a 2D prefix sum of plain values: the block up and to the left is inside both `D[i][j - 1]` and `D[i - 1][j]`, so it was added twice and must be taken away once.

**Why are the 4 corners right?** Think about 1 mark alone. After the 2D prefix sum, a mark `+v` at `(a, b)` adds `v` to every tile `(i, j)` with `i ≥ a` and `j ≥ b`: the whole quarter-plane below and to the right of it. Now put the 4 marks of a carpet together and look at a tile in each region around the carpet:

| tile is ... | marks that reach it | total |
|---|---|---|
| inside the carpet | `+v` at `(r1, c1)` | `v` |
| right of it (rows `r1..r2`, column `> c2`) | `+v`, `-v` at `(r1, c2 + 1)` | 0 |
| below it (row `> r2`, columns `c1..c2`) | `+v`, `-v` at `(r2 + 1, c1)` | 0 |
| below and right (row `> r2`, column `> c2`) | all 4: `+v - v - v + v` | 0 |
| above or left of it | none | 0 |

Only the inside keeps `v`. The last row of the table is the reason for the 4th mark: **2 minus marks cover the bottom-right region twice, and the `+v` at `(r2 + 1, c2 + 1)` gives back 1 of them.** Without it that region ends up at `-v`.

Let's walk Example 1. The grid `D` has rows 0 to 4 and columns 0 to 5; row 0 and column 0 stay 0. After the 3 carpets, rows 1 to 4 of `D` hold these marks (columns 1 to 5):

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| row 1 | 2 | 0 | 0 | -2 | 0 |
| row 2 | 0 | 1 | 0 | 0 | -1 |
| row 3 | 3 | -5 | 0 | 2 | 0 |
| row 4 | -5 | 4 | 0 | 0 | 1 |

Some marks share a cell. `D[3][1] = 3` is the `-2` from carpet 1 plus the `+5` from carpet 3. `D[4][2] = 4` is the `-1` from carpet 2 plus the `+5` from carpet 3. Marks just add, so sharing a cell is fine.

Now the 2D prefix sum, row by row:

- Row 1: `D[1][1] = 2 + 0 + 0 - 0 = 2`, then `2`, `2`, then `D[1][4] = -2 + 2 + 0 - 0 = 0`. Row 1 is `2 2 2 0`.
- Row 2: `D[2][1] = 0 + 0 + 2 - 0 = 2`. `D[2][2] = 1 + 2 + 2 - 2 = 3`. `D[2][3] = 0 + 3 + 2 - 2 = 3`. `D[2][4] = 0 + 3 + 0 - 2 = 1`. Row 2 is `2 3 3 1`.
- Row 3: `D[3][1] = 3 + 0 + 2 - 0 = 5`. `D[3][2] = -5 + 5 + 3 - 2 = 1`. `D[3][3] = 0 + 1 + 3 - 3 = 1`. `D[3][4] = 2 + 1 + 1 - 3 = 1`. Row 3 is `5 1 1 1`.

All 3 rows match the painted floor. We never compute row 4 or column 5: they only hold the cancelling marks, and nobody prints them.

Look at `D[3][4] = 2`. That is carpet 1's 4th corner. Without it, `D[3][4]` would be 0 and tile `(3, 4)` would come out as `0 + 1 + 1 - 3 = -1`: a negative carpet, which is impossible.

> **Note:** Make `D` of size `(n + 2) x (m + 2)` and use the tiles at indexes 1 to `n` and 1 to `m`. Row 0 and column 0 give the prefix sum its zeros on the top and left, so `D[i - 1][j - 1]` needs no `if`. Row `n + 1` and column `m + 1` give the marks at `r2 + 1` and `c2 + 1` a place to land when a carpet reaches the last row or column.

**C++.**

```cpp
vector<vector<int>> D(n + 2, vector<int>(m + 2, 0));
// for each carpet (r1, c1, r2, c2, v):
D[r1][c1] += v;
D[r1][c2 + 1] -= v;
D[r2 + 1][c1] -= v;
D[r2 + 1][c2 + 1] += v;
// after all carpets:
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
```

The prefix line reads 3 cells that were finished earlier and updates `D[i][j]` in place. We do not need a second grid: once a cell holds its thickness, the mark that was there is no longer needed.

**Java.**

```java
int[][] D = new int[n + 2][m + 2];
// for each carpet (r1, c1, r2, c2, v):
D[r1][c1] += v;
D[r1][c2 + 1] -= v;
D[r2 + 1][c1] -= v;
D[r2 + 1][c2 + 1] += v;
// after all carpets:
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
```

`new int[n + 2][m + 2]` starts at 0 everywhere, so the spare row and column need no setup. If you write `new int[n][m]` with 0-based tiles instead, a carpet that reaches the last column writes `D[r][m]`, which does not exist, and Java stops with `ArrayIndexOutOfBoundsException`.

**Another way to finish: 2 passes.** The 2D prefix line does both running sums at once. You can also do them one after the other: first a running sum along every row (`D[i][j] += D[i][j - 1]`), then a running sum down every column (`D[i][j] += D[i - 1][j]`). The result is the same, because each pass undoes 1 of the 2 difference steps. The 2-pass form is easier to get right if the 4-term line feels slippery; the 1-pass form is shorter and lets us print each row as soon as it is done.

**Complexity boxes.** The brute force is O(k · n · m). The better way is O(k · n + n · m). Can we do O(k + n · m)? Yes: 4 marks per carpet in O(1), and 1 prefix pass over the floor in O(n · m). Can we do better than that? No: the output alone has `n · m` numbers, and we must read all `5k` numbers of the input.

## Writing The Solution

If the 4 corners and the prefix line are clear, the code is short. Sanity checks first:

- Is `D` of size `(n + 2) x (m + 2)`, all zeros at the start?
- Are the 4 signs `+ - - +` in the order `(r1, c1)`, `(r1, c2 + 1)`, `(r2 + 1, c1)`, `(r2 + 1, c2 + 1)`?
- Is it `c2 + 1` and `r2 + 1`, not `c2` and `r2`? The carpet covers `c2` itself, so the cancelling mark goes 1 tile after it.
- Does the prefix pass start at `i = 1` and `j = 1`, and run `i` in the outer loop so the row above is finished?
- Is the prefix pass done once, after all carpets, and not after each carpet?
- Are only rows 1 to `n` and columns 1 to `m` printed, with single spaces and no space at the end of a line?
- Is the whole floor collected in 1 string before printing?

**About the input and output size.** The largest tests have about `6 · 10^4` carpet lines, close to 900 KB of input, and print up to `122,500` numbers. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the output in a `string` or a `StringBuilder`. In the code below, each row is turned into text as soon as its prefix sums are done, which is 1 pass over the floor.

**Test it against the brute force.** A stress test is the fastest way to trust the 4 corners: a short script that makes random floors up to 6 by 6 with a few random carpets, runs both programs and stops at the first difference. A forgotten 4th corner fails on almost every random input, because most random carpets leave room below and to the right. A sign slip at 1 corner fails just as fast. The small array, `n x m` instead of `(n + 2) x (m + 2)`, fails as soon as a carpet reaches the last row or column, which happens often on small floors.

[[code-tabs]]

The C++, Java and Python versions match step by step: read the floor size and the carpets, put 4 marks per carpet, then run the 2D prefix sum row by row and print each row right after it is built. The C version stores `D` as 1 flat array of `(n + 2) · (m + 2)` numbers, where `D[i][j]` is at index `i · (m + 2) + j`; that is the same grid with less memory overhead. JavaScript does the same with an `Int32Array`, which is fast and holds every thickness here, since none passes `10^8`.

## Testing / Reflection

Let's run the code on Sample 1. First each carpet puts its 4 marks into `D`. Then the 2D prefix sum runs row by row, and each row comes out final.

[[visual:carpet-grid-dry-run]]

The marks of the 3 carpets land as in the table above. Row 1 becomes `2 2 2 0`, row 2 becomes `2 3 3 1`, and row 3 becomes `5 1 1 1`, which is the expected output.

**Time complexity:** O(1) per carpet for the 4 marks, and O(n · m) for the prefix pass and the printing: O(k + n · m) in all. For `k = 10^5` and a 350 by 350 floor that is about `5 · 10^5` simple steps, against up to `1.2 · 10^10` for painting tile by tile.

**Space complexity:** O(n · m) for `D`, which is also the size of the output. We reuse `D` for the final thicknesses, so there is no second grid.

Interesting observations:

- **A difference array turns a range update into a few marks.** 2 marks in 1D, 4 marks in 2D. The cost of an update no longer depends on its size.
- **2D is 1D applied twice.** Row ranges first gave 2 marks per row; those marks were themselves column ranges, so a second difference step cut them to 4 marks. The 2D prefix sum undoes both steps at once.
- **The 4th corner is inclusion-exclusion.** The 2 minus marks both reach the region below and to the right, so 1 plus mark must add it back, the same `- D[i - 1][j - 1]` idea as in the prefix line.
- **Padding removes every border `if`.** A spare row and column on each side make the marks and the prefix formula the same for every tile.
- **Order is free.** Because additions commute, the marks can be written in any order and the floor is built once at the end.

How we tested it:

- The brute force, painting every tile, checked every small test.
- Carpets in the middle of the floor, with real tiles below and to the right, catch the forgotten 4th corner; Sample 1 already does.
- Carpets that reach the last row or the last column, and whole-floor carpets, catch an array without the spare row and column.
- Floors of 1 row and of 1 column check that the 2D code also handles the 1D case.
- Tiles that no carpet covers check that 0 is printed, and repeated identical carpets check that marks add up.
- About `6 · 10^4` carpets that each cover almost a 350 by 350 floor catch painting tile by tile.
- `5 · 10^4` carpets of 1000 mm over a 200 by 200 floor give the thickest tiles, `5 · 10^7`.

Common mistakes:

- Forgetting `D[r2 + 1][c2 + 1] += v`, so the region below and to the right goes negative.
- A wrong sign at 1 corner, for example `+v` at `(r1, c2 + 1)`.
- Marking at `c2` and `r2` instead of `c2 + 1` and `r2 + 1`, which cuts the last column and row off every carpet.
- An array of size `n x m`, so a carpet at the edge writes outside it.
- Running the prefix pass after every carpet: correct, but back to O(k · n · m).
- Printing the spare row or column, or a space at the end of each line.

Related problems in this chapter: `paint-the-fence-layers` (the same range update on a 1D fence, with 2 marks), `covered-by-exactly-k-carpets` (the same 4 marks with `v = 1`, then counting tiles instead of printing them) and `paint-then-rectangle-sums` (a 2D difference array to build the grid, then a 2D prefix sum to answer rectangle questions on it).

Interview follow-ups:

- **What if the carpets are given with 0-based corners?** Shift every index by 1 when you read it, and keep the 1-based `D` with its padding. Mixing the 2 styles inside the formulas is where the bugs come from.
- **What if, after the carpets, you get many questions "total thickness of a rectangle"?** Build the floor with the 4 marks, then take a second 2D prefix sum of the floor, and answer each question with the 4-term rectangle formula in O(1).
- **What if the floor is 10^9 by 10^9 but there are only 10^5 carpets?** The grid does not fit. Compress the coordinates: only the values `r1`, `r2 + 1`, `c1` and `c2 + 1` matter, so there are at most `2 · 10^5` distinct rows and columns. Run the same marks on the compressed grid, where each cell stands for a block of real tiles.
- **What if carpets can also be removed, and questions come between the changes?** A prefix pass at the end no longer works. A 2D Fenwick tree stores the same 4 marks and answers "thickness of tile `(i, j)`" as a prefix sum in O(log n · log m).
- **What if a carpet can be 10^9 mm thick?** The totals pass 2^31 − 1: switch `D` to `long long` in C++ and `long` in Java.

**Revision card:** 4 marks per rectangle, `+v` at `(r1, c1)`, `-v` at `(r1, c2 + 1)`, `-v` at `(r2 + 1, c1)`, `+v` at `(r2 + 1, c2 + 1)`; 1 2D prefix pass; `D` of size `(n + 2) x (m + 2)`; O(k + n · m).

**When many rectangles each add the same value to every cell inside, do not paint them: mark their 4 corners and let 1 prefix pass do the painting for all of them at once.**
