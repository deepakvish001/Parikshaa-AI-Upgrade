## Problem

**A wall of `n` rows and `m` columns starts at 0. `k` throws each add `v` grams to every tile of a rectangle. After all throws, `q` questions each ask for the total grams on a rectangle. Print each total.**

```
Input:
3 3 2 3
1 1 2 2 5
2 2 3 3 1
1 1 3 3
2 2 3 3
2 1 2 3

Output:
24
9
12
```

The first throw puts 5 grams on rows 1 to 2 and columns 1 to 2. The second puts 1 gram on rows 2 to 3 and columns 2 to 3. The wall becomes

```
5 5 0
5 6 1
0 1 1
```

The whole wall holds 24 grams, the bottom-right 2 x 2 block holds `6 + 1 + 1 + 1 = 9`, and row 2 holds `5 + 6 + 1 = 12`.

## Understand The Problem

This problem is 2 problems of the lesson, one after the other. First come **updates**: "add `v` to every tile of a rectangle". Then come **questions**: "what is the total of a rectangle?". The important word in the statement is **before**: all throws happened before the first question. So the wall is fixed by the time anyone asks.

That order is the key. If questions and throws were mixed, the wall would change between 2 questions, and we would need a much heavier tool. Here we can do the work in clean phases:

1. Read all throws and record them cheaply.
2. Turn the records into the final wall.
3. Prepare the wall for rectangle sums.
4. Answer every question in O(1).

> **Note:** Before you pick a technique for "updates and questions", ask: "Do all the updates come before all the questions?" If yes, the problem is **offline**, and difference arrays plus prefix sums are enough. If they are mixed, you need a structure that updates and answers live, like a Fenwick tree.

Let's look at Sample 1 again, as tiles with their row and column:

| | col 1 | col 2 | col 3 |
|---|---|---|---|
| row 1 | 5 | 5 | 0 |
| row 2 | 5 | 6 | 1 |
| row 3 | 0 | 1 | 1 |

Tile (2, 2) is in both throws, so it holds `5 + 1 = 6`. Tile (1, 3) is in neither, so it holds 0.

The shape of the solution, before we know it:

```
read n, m, k, q -> 4 marks per throw -> 2 passes over the n x m wall -> 4 lookups per question -> print q lines
```

### Questions about the input

- How big is the wall? **From 1 x 1 up to 1000 x 1000,** so up to `10^6` tiles.
- How many throws and questions? **From 1 to 5 · 10^4 each.**
- How big is a throw? **`1 ≤ v ≤ 10^5` grams.** It is never 0 and never negative.
- Can a rectangle be 1 tile, or the whole wall? **Yes, both.** `r1 = r2` and `c1 = c2` is 1 tile; `1 1 n m` is the whole wall.
- Can throws overlap? **Yes.** The grams add up.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- Can an answer be 0? **Yes,** when no throw touched that rectangle. Sample 3 shows it.
- How big can an answer get? A tile gets at most `k · v = 5 · 10^4 · 10^5 = 5 · 10^9` grams. That alone is more than a 32-bit `int`, which stops at `2,147,483,647`. A question over the whole wall adds `10^6` such tiles: up to `5 · 10^15`. **So everything needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

**Example 1:** Sample 1, the 3 x 3 wall with 2 overlapping throws → `24`, `9`, `12`.

**Why this example?** The throws overlap on tile (2, 2), so the per-tile values are not just copies of 1 throw. The question `2 2 3 3` starts at row 2 and column 2, so its answer needs the full rectangle formula, with all 4 corners. The question `2 1 2 3` is 1 full row.

**Example 2:** a 1 x 5 wall, throws `1 1 1 5 100000` and `1 3 1 4 7` → `500014` and `200007`.

**Why this example?** With 1 row, the problem becomes the 1D version: a difference array and a prefix sum. It is a good test that the 2D code still works when the wall is a line. It also has the largest `v`, so the totals start to get big.

**Example 3:** a 2 x 2 wall, 1 throw on tile (2, 2), questions `1 1 1 2` and `1 1 2 2` → `0` and `3`.

**Why this example?** A question can see no gulal at all, and the answer is then 0, not something left over from a mark. It also has a throw on the last row and the last column, so its clean-up marks fall outside the wall.

Let's hand run Example 1 from the start, the slow way. Start with a 3 x 3 wall of zeros.

- Throw `1 1 2 2 5`: tiles (1, 1), (1, 2), (2, 1), (2, 2) get 5 each.
- Throw `2 2 3 3 1`: tiles (2, 2), (2, 3), (3, 2), (3, 3) get 1 each.
- The wall is now `5 5 0 / 5 6 1 / 0 1 1`.
- Question `1 1 3 3`: add all 9 tiles: `10 + 12 + 2 = 24`.
- Question `2 2 3 3`: `6 + 1 + 1 + 1 = 9`.
- Question `2 1 2 3`: `5 + 6 + 1 = 12`.

Observations:

- **There are 2 different jobs.** A throw is a **range update** on a rectangle. A question is a **range sum** on a rectangle. The lesson has a tool for each: the 2D difference grid for the first, 2D prefix sums for the second.
- **The 2 jobs connect through the final wall.** The difference grid gives the final value of every tile. The prefix sums are built on those final values.
- **The order of the throws does not matter.** Only the final wall matters, and addition does not care about order.
- **A question needs the whole rectangle, not 1 tile.** Knowing the wall is not enough; we still need fast rectangle sums over it.

**A wrong turn first.** The lesson showed that 1 2D prefix pass over the difference grid gives the wall. And the question formula `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]` is fresh in the mind. So the hand does 1 pass and uses that formula right away on the result. On Example 1, question `1 1 3 3`, the array after 1 pass is the wall itself, and the formula gives `g[3][3] - g[0][3] - g[3][0] + g[0][0] = 1 - 0 - 0 + 0 = 1`. **But this gives the wrong answer!** The answer is 24. After 1 pass, cell (3, 3) holds the gulal **on** tile (3, 3), not the gulal on **all** tiles up to (3, 3). The rectangle formula only works on prefix sums. **Lesson: 1 pass undoes the difference and gives values. A rectangle sum needs 1 more pass, over those values. Count the passes: 2D difference + 2 passes = prefix sums of the wall.**

**A second wrong turn.** Now with 2 passes, the formula is written from memory, and a term is lost: `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1]`. On Example 1, question `1 1 3 3`, the missing term is `P[0][0] = 0`, so the answer is still 24. It looks fine. But question `2 2 3 3` gives `24 - 10 - 10 = 4`. **But this gives the wrong answer!** The answer is 9. The block of rows 1..1 and columns 1..1, `P[1][1] = 5`, is inside both "the rows above" and "the columns on the left", so it was subtracted twice. It must be added back once. **Lesson: test the rectangle formula on a question with `r1 > 1` and `c1 > 1`. A question that starts at row 1 or column 1 hides a missing corner, because that corner is 0.**

### Brute force

The plain way follows the story: paint every tile of every throw, then add up every tile of every question.

```
wall = n x m zeros (64-bit)
for each throw (r1, c1, r2, c2, v):
    for i = r1 .. r2: for j = c1 .. c2: wall[i][j] += v
for each question (r1, c1, r2, c2):
    total = 0
    for i = r1 .. r2: for j = c1 .. c2: total += wall[i][j]
    print total
```

It is clearly correct: it does exactly what the statement says, tile by tile.

How slow is it? A rectangle can be the whole wall, `10^6` tiles. With `k = q = 5 · 10^4` that is up to `10^11` tile steps. Our largest tests have about `5.4 · 10^4` almost-full rectangles, about `5 · 10^10` steps. The C++ version runs for more than 30 seconds there against a limit of 1 second. It is a fine checker for small tests.

Where is the waste? Each throw touches up to a million tiles although it is described by 5 numbers. Each question adds up to a million tiles, and the questions add the same tiles again and again. Both jobs need a shortcut.

### Optimal

**Step 1: record each throw with 4 marks.** Use a 2D difference grid `D` of size `(n + 2) x (m + 2)`, all zeros. For a throw `r1 c1 r2 c2 v`:

```
D[r1][c1]         += v
D[r1][c2 + 1]     -= v
D[r2 + 1][c1]     -= v
D[r2 + 1][c2 + 1] += v
```

Why these 4? After a 2D prefix sum, a mark `+v` at `(a, b)` adds `v` to every tile below and to the right of it, that is every `(i, j)` with `i ≥ a` and `j ≥ b`. So `+v` at `(r1, c1)` paints too much: the whole bottom-right area from the throw's corner. `-v` at `(r1, c2 + 1)` removes the part to the right of the rectangle. `-v` at `(r2 + 1, c1)` removes the part below it. The area below **and** to the right was removed twice, so `+v` at `(r2 + 1, c2 + 1)` gives it back once. What is left is exactly the rectangle.

**Step 2: the first 2D prefix pass gives the wall.** Let `g` be the 2D prefix sum of `D`:

```
g[i][j] = D[i][j] + g[i - 1][j] + g[i][j - 1] - g[i - 1][j - 1]
```

for `i = 1..n` and `j = 1..m`, with row 0 and column 0 equal to 0. Now `g[i][j]` is the gulal on tile `(i, j)`.

**Step 3: the second 2D prefix pass gives rectangle sums.** Let `P` be the 2D prefix sum of `g`, the same formula again:

```
P[i][j] = g[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
```

Now `P[i][j]` is the gulal on all tiles of rows `1..i` and columns `1..j`.

**Step 4: each question is 4 lookups.**

```
answer = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
```

`P[r2][c2]` is everything up to the bottom-right corner. Subtract the rows above the rectangle, `P[r1 - 1][c2]`, and the columns on its left, `P[r2][c1 - 1]`. The top-left block, `P[r1 - 1][c1 - 1]`, was in both, so add it back.

Let's walk Example 1. The 2 throws put these marks in `D` (rows and columns 1 to 4 shown; row 4 and column 4 are the spare ones):

| D | col 1 | col 2 | col 3 | col 4 |
|---|---|---|---|---|
| row 1 | 5 | 0 | -5 | 0 |
| row 2 | 0 | 1 | 0 | -1 |
| row 3 | -5 | 0 | 5 | 0 |
| row 4 | 0 | -1 | 0 | 1 |

The first pass, row by row: row 1 of `g` is the running sum `5 5 0`. Row 2 is its own running sum `0 1 1` plus row 1 of `g`: `5 6 1`. Row 3 is `-5 -5 0` plus `5 6 1`: `0 1 1`. That is the wall.

The second pass gives `P`:

| P | col 1 | col 2 | col 3 |
|---|---|---|---|
| row 1 | 5 | 10 | 10 |
| row 2 | 10 | 21 | 22 |
| row 3 | 10 | 22 | 24 |

- `1 1 3 3`: `P[3][3] - P[0][3] - P[3][0] + P[0][0] = 24 - 0 - 0 + 0 = 24`.
- `2 2 3 3`: `P[3][3] - P[1][3] - P[3][1] + P[1][1] = 24 - 10 - 10 + 5 = 9`.
- `2 1 2 3`: `P[2][3] - P[1][3] - P[2][0] + P[1][0] = 22 - 10 - 0 + 0 = 12`.

All 3 match the hand run. Notice that the marks in row 4 and column 4 never reach the printed part: they cancel what the throws would paint below row 3 or right of column 3.

Example 3 shows the edge case. The throw `2 2 2 2 3` on the 2 x 2 wall puts `+3` at `D[2][2]`, `-3` at `D[2][3]`, `-3` at `D[3][2]` and `+3` at `D[3][3]`. Only the first mark is inside the wall; the other 3 sit in the spare row and column. The wall after the first pass is `0 0 / 0 3`, so `P` is `0 0 / 0 3`, and the question `1 1 1 2` gives `P[1][2] - P[0][2] - P[1][0] + P[0][0] = 0`. The marks outside the wall still matter in general: on a bigger wall they are what stops the paint.

> **Note:** Give `D` 1 spare row and 1 spare column: size `(n + 2) x (m + 2)`. A throw that reaches the last row writes to row `n + 1`, and one that reaches the last column writes to column `m + 1`. Give `g` and `P` a row 0 and a column 0 of zeros, so that `P[r1 - 1][...]` with `r1 = 1` and `P[...][c1 - 1]` with `c1 = 1` need no `if`.

**C++.**

```cpp
vector<vector<long long>> D(n + 2, vector<long long>(m + 2, 0));
// for each throw (r1, c1, r2, c2, v):
D[r1][c1] += v;
D[r1][c2 + 1] -= v;
D[r2 + 1][c1] -= v;
D[r2 + 1][c2 + 1] += v;
// after all throws:
vector<vector<long long>> g(n + 1, vector<long long>(m + 1, 0)), P(n + 1, vector<long long>(m + 1, 0));
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) g[i][j] = D[i][j] + g[i - 1][j] + g[i][j - 1] - g[i - 1][j - 1];
    for (int j = 1; j <= m; j++) P[i][j] = g[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
}
// for each question (r1, c1, r2, c2):
long long ans = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
```

The 2 passes can share 1 loop over the rows: row `i` of `P` only needs row `i` of `g` and row `i - 1` of `P`, and both are ready by then.

**Java.**

```java
long[][] D = new long[n + 2][m + 2];
// for each throw (r1, c1, r2, c2, v):
D[r1][c1] += v;
D[r1][c2 + 1] -= v;
D[r2 + 1][c1] -= v;
D[r2 + 1][c2 + 1] += v;
// after all throws:
long[][] g = new long[n + 1][m + 1], P = new long[n + 1][m + 1];
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) g[i][j] = D[i][j] + g[i - 1][j] + g[i][j - 1] - g[i - 1][j - 1];
    for (int j = 1; j <= m; j++) P[i][j] = g[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
}
// for each question (r1, c1, r2, c2):
long ans = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
```

Java arrays start filled with zeros, so row 0 and column 0 are ready. 3 grids of about `10^6` `long` values are about 24 MB, well inside 256 MB.

**Why is it correct?** Take 1 throw. After the first pass, its 4 marks add `v` exactly on its rectangle, as shown in Step 1. The first pass is linear, so the marks of all throws together give the sum of all throws, which is the wall. The second pass is the ordinary 2D prefix sum of the wall, so `P[i][j]` is the total of rows `1..i` and columns `1..j`. The question formula is inclusion and exclusion over 4 such blocks: every tile inside the rectangle is counted once, every tile above it or on its left is counted `+1 - 1 = 0` times, and every tile in the top-left block is counted `+1 - 1 - 1 + 1 = 0` times.

**Complexity boxes.** The brute force is O((k + q) · n · m). Could we skip the wall and answer a question straight from the throws? For each question we could add `v` times the overlap area of every throw: O(k) per question, `2.5 · 10^9` steps at the limits, still too slow. O(n · m + k + q) means O(1) per throw, O(1) per question and 1 sweep over the wall, which is what 4 marks, 2 passes and 4 lookups give. The sweep over `10^6` tiles is unavoidable here, because the wall has that many tiles that can all differ.

## Writing The Solution

If the 3 grids are clear, the code is short. Sanity checks first:

- Is `D` of size `(n + 2) x (m + 2)`, so that row `n + 1` and column `m + 1` exist?
- Are the 4 marks `+v`, `-v`, `-v`, `+v`, at `(r1, c1)`, `(r1, c2 + 1)`, `(r2 + 1, c1)`, `(r2 + 1, c2 + 1)`?
- Are both passes done, the second one over the result of the first?
- Does the question formula have all 4 terms, with `- - +`?
- Are `D`, `g`, `P` and the answer all 64-bit, and `v` read as 64-bit too?
- Are all passes done after all throws are read, and before the first question?

**About the input size.** The largest tests have about 54000 lines, around 830 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing.

**Test it against the brute force.** A stress test with random walls up to 6 x 6 and a few throws and questions finds every wrong turn of this problem within a few tries: the 1-pass mistake on almost any input, the missing corner on the first question with `r1 > 1` and `c1 > 1`, and a missing 4th mark on the first throw that ends before the last row and the last column. Make sure the generator can produce rectangles that touch the last row and column, or an undersized `D` goes unnoticed.

**A quick check on any output.** The whole wall must hold the sum of `v · (r2 - r1 + 1) · (c2 - c1 + 1)` over all throws. On Example 1 that is `5 · 2 · 2 + 1 · 2 · 2 = 20 + 4 = 24`, the answer to the question `1 1 3 3`. Printing `P[n][m]` and comparing it with this sum is a 2-line test that catches wrong marks at once.

**What overflow looks like.** In a hidden test, 20000 throws of `10^5` grams each cover the whole wall of 1000 x 1000 tiles. A question over the whole wall must print `2000000000000000`. A Java solution with `int` prints `1233977344`. It is positive and looks like a real answer, which makes it more dangerous than a crash.

[[code-tabs]]

The C++ and Java code match step by step: read the throws and put 4 marks in `D` for each, then 1 loop over the rows that fills a row of `g` and a row of `P`, then 4 lookups per question. The C version saves memory: it runs the 2D prefix pass twice over the same flat array `D`, which first becomes the wall and then the prefix sums. The Python version builds each row of `g` and `P` with `accumulate` and `map`, which keeps the `10^6` tiles fast. JavaScript keeps numbers as 64-bit floats, exact up to about `9 · 10^15`; the totals here stay below `5 · 10^15`, and its code builds `P` from a running row sum, so no single sum passes that.

## Testing / Reflection

Let's run the code on Sample 1. We watch the 2 throws put their marks in `D`, then each row of the wall and of `P` appear, then the 3 questions answered by 4 lookups each.

[[visual:gulal-wall-dry-run]]

The wall comes out as `5 5 0 / 5 6 1 / 0 1 1`, `P` as `5 10 10 / 10 21 22 / 10 22 24`, and the questions as `24 - 0 - 0 + 0 = 24`, `24 - 10 - 10 + 5 = 9` and `22 - 10 - 0 + 0 = 12`.

**Time complexity:** O(1) per throw, O(n · m) for the 2 passes, and O(1) per question: O(n · m + k + q). At the limits that is about `2 · 10^6 + 10^5` simple steps, against up to `10^11` for the brute force.

**Space complexity:** O(n · m) for the grids. With 1 array reused for both passes, as in the C version, it is 1 grid of `(n + 2) x (m + 2)` values.

Interesting observations:

- **Difference and prefix are inverses.** The 2D difference grid is "1 pass before" the wall, and `P` is "1 pass after" it. From marks to rectangle sums is exactly 2 passes.
- **Updates write corners, questions read corners.** A throw writes 4 corners of `D`; a question reads 4 corners of `P`. The signs are the same pattern, `+ - - +`.
- **The offline order is what makes it easy.** All throws come first, so 1 sweep over the wall is enough.
- **A 1-row wall is the 1D problem.** With `n = 1`, the marks in row 2 never matter, and the method is the 1D difference array plus prefix sums.
- **The sizes grow at each level.** `v` is up to `10^5`, a tile up to `5 · 10^9`, a question up to `5 · 10^15`.

How we tested it:

- The brute force, painting and adding tile by tile, checked every small test.
- Every sample catches the 1-pass mistake.
- Questions with `r1 > 1` and `c1 > 1` (the `inner` questions) catch the missing corner.
- Throws that end before the last row and column, with questions on the tiles below and to the right, catch a missing 4th mark.
- Throws that reach the last row or column catch a `D` without spare row and column.
- 1-row and 1-column walls check that the 2D code works on a line.
- Thousands of throws of `10^5` grams over the whole wall push the totals to `3 · 10^15`, which catches `int`.
- Tens of thousands of almost-full rectangles on a 1000 x 1000 wall catch the tile-by-tile brute force.

Common mistakes:

- Doing only 1 prefix pass and then using the rectangle formula.
- Forgetting `+ P[r1 - 1][c1 - 1]` in the question.
- Forgetting the 4th mark, `D[r2 + 1][c2 + 1] += v`.
- A `D` of size `n x m` or `(n + 1) x (m + 1)` with 0-based indexes, so `r2 + 1` or `c2 + 1` is out of bounds.
- Keeping any of the grids in a 32-bit `int`.
- Rebuilding the prefix sums after every throw, which brings back O(k · n · m).

Related problems in this chapter: `carpet-layers-grid` (the 2D difference grid alone: print the wall), `orchard-rectangle-mangoes` (2D prefix sums alone: rectangle sums on a fixed grid) and `updates-then-range-queries` (the same 2-phase idea on a 1D array).

Interview follow-ups:

- **What if throws and questions come mixed?** The wall changes between questions, so prefix sums go stale. 2D Fenwick trees then work: 4 of them, the 2D form of the 1D range-update range-query trick with 2 trees, give O(log n · log m) per throw and per question.
- **What if the wall is 10^9 x 10^9?** Too many tiles to sweep. Compress the coordinates that throws and questions use, so the grid has at most `2(k + q)` distinct rows and columns, and weight each compressed cell by its real area.
- **What if the questions ask for 1 tile only?** Then 1 pass is enough: answer `g[r][c]` directly.
- **What if a question asks for the largest tile in a rectangle instead of the total?** Subtraction does not work for maximum. Build the wall with the difference grid, then use a 2D sparse table or a segment tree over it.
- **What if `v` can be negative (washing)?** Nothing changes in the method; only the answer can now be negative, and the 64-bit type still holds it.

**Revision card:** 4 marks `+ - - +` in `D` of size `(n + 2) x (m + 2)`; 2D prefix of `D` = wall `g`; 2D prefix of `g` = `P`; answer = `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`; 64-bit; O(n · m + k + q).

**When all updates come before all questions, count the passes: the difference grid is 1 pass before the values, and the rectangle sums are 1 pass after them.**
