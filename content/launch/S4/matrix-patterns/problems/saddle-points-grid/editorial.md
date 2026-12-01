## Problem

**Given an `n x m` grid of different rents, print every stall whose rent is the lowest in its row (lane) and the highest in its column, as `lane column` counted from 1, in row-major order, or `NONE` if there is no such stall.**

```
Input:
3 4
6 2 11 9
13 10 15 12
4 7 14 1

Output:
2 2
```

The stall in lane 2, column 2 has rent 10. In its lane the rents are `13, 10, 15, 12`, and 10 is the lowest. In its column the rents are `2, 10, 7`, and 10 is the highest. No other stall passes both tests.

## Understand The Problem

Let's not jump to code. This problem has 2 rules that look alike, a row rule and a column rule, and the easiest way to fail it is to mix them up. So let's pin them down first.

- **The grid:** lane `i` is row `i`, and the stalls of all lanes line up in columns. Row and column are just the 2 directions of the grid.
- **Rule 1, about the row:** the stall's rent is the **minimum** of its lane. It is the cheapest stall in its row.
- **Rule 2, about the column:** the stall's rent is the **maximum** of its column. It is the dearest stall in its column.
- **Both at once.** A stall that passes only 1 rule is not fair.
- **All rents are different.** There are no ties to think about, and, as we will prove, this also means there is at most 1 fair stall.
- **The output is positions, not rents,** counted from 1, or the word `NONE`.

Here is Sample 1 with the minimum of each lane on the right and the maximum of each column at the bottom:

| | col 1 | col 2 | col 3 | col 4 | lane min |
|---|---|---|---|---|---|
| lane 1 | 6 | 2 | 11 | 9 | 2 |
| lane 2 | 13 | 10 | 15 | 12 | 10 |
| lane 3 | 4 | 7 | 14 | 1 | 1 |
| col max | 13 | 10 | 15 | 12 | |

A stall is fair when its rent equals the number at the end of its row **and** the number at the bottom of its column. The 10 in lane 2, column 2 is the only one. The 2 in lane 1 is the cheapest of its lane, but its column has a 10, so it is not the dearest there. The 15 is the dearest of its column, but it is the dearest of its lane too, not the cheapest.

> **Note:** In an interview, repeat the 2 rules back in your own words and say which direction each one looks along: "minimum along the row, maximum along the column". The reversed pair, "maximum along the row, minimum along the column", is a different and equally famous question, and an interviewer may well have either in mind.

The shape of the solution, before we know it:

```
read n, m and the grid -> find the stalls that pass both rules -> print them, or NONE
```

### Questions about the input

- How big is the grid? **`n · m ≤ 10^5` stalls**, and each side can be anything from 1 to `10^5`. So 1 lane of `10^5` stalls is allowed, and so is 1 column of `10^5` stalls.
- Can there be 1 lane? **Yes.** Then every column has 1 stall, which is trivially the dearest of its column.
- How big is a rent? **From 1 to 10^9.** It fits in a 32-bit `int`, and we only compare rents, never add them.
- Can 2 rents be equal? **No.** The statement promises all rents are different.
- Is the grid sorted in any way? **No.** Any order is possible.

### Questions about the output

- How many lines can there be? The statement says "every fair stall", so in general a list. **With different rents it is at most 1 line,** and we will prove it below. When there is none, the output is the single line `NONE`.
- Are positions 0-based? **No: lane and column are counted from 1.** Most code uses 0-based indexes, so `i + 1` and `j + 1` are printed.
- What is row-major order? Lane by lane from the top, and left to right inside a lane. With at most 1 stall it hardly matters, but the order rule keeps the output unique in every case.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few grids by hand.

**Example 1:** Sample 1 → `2 2`.

**Why this example?** It has a fair stall in the middle of the grid, not on an edge. It also has the traps: the cheapest stall of the whole grid (the 1) is not fair, the dearest stall of the whole grid (the 15) is not fair, and a stall that passes the reversed rules exists (the 11 in lane 1, column 3: the dearest of its lane and the cheapest of its column).

**Example 2:** the grid `1 4 / 3 2` → `NONE`.

**Why this example?** Every lane has a minimum and every column has a maximum, yet no stall is both. The answer can be empty, and the code must print `NONE` rather than nothing.

**Example 3:** 1 lane, `8 3 9 1 6` → `1 4`.

**Why this example?** It is the smallest kind of grid that is not a single cell. Every column has only 1 stall, so rule 2 is always true, and the fair stall is simply the cheapest stall of the lane. A 1-lane grid always has exactly 1 fair stall.

**Example 4:** the grid `1 2 3 / 4 5 6 / 7 8 9` → `3 1`.

**Why this example?** The lane minimums are all in column 1 (`1, 4, 7`), and column 1's maximum is the 7 at the bottom. So the fair stall is the bottom-left corner. The dearest stall, the 9, is at the bottom-right, and a solution that confuses the rules lands there or at the top-right instead.

Let's check every stall of Example 1 by hand, starting from the first cell. For each stall we look along its lane for anything cheaper, and down its column for anything dearer.

- Lane 1, column 1, rent 6: lane 1 has a 2, which is cheaper. Not fair.
- Lane 1, column 2, rent 2: nothing in lane 1 is cheaper. Column 2 is `2, 10, 7`, and 10 is dearer. Not fair.
- Lane 1, column 3, rent 11: lane 1 has a 6, cheaper. Not fair.
- Lane 1, column 4, rent 9: lane 1 has a 6, cheaper. Not fair.
- Lane 2, column 1, rent 13: lane 2 has a 10, cheaper. Not fair.
- Lane 2, column 2, rent 10: lane 2 is `13, 10, 15, 12`, nothing cheaper. Column 2 is `2, 10, 7`, nothing dearer. **Fair.**
- Lane 2, columns 3 and 4: the 10 is cheaper than both. Not fair.
- Lane 3, columns 1 to 3: the 1 in column 4 is cheaper. Not fair.
- Lane 3, column 4, rent 1: nothing in lane 3 is cheaper. Column 4 is `9, 12, 1`, and 9 is dearer. Not fair.

Only `2 2`.

Observations:

- **Rule 1 depends only on the lane, not on which stall of it.** "Is this rent the minimum of lane `i`?" is the same as "does this rent equal `min(lane i)`?". The minimum of lane `i` is the same number for all `m` stalls of that lane.
- **Rule 2 depends only on the column.** In the same way, it is "does this rent equal `max(column j)`?".
- **So each lane has exactly 1 candidate for rule 1.** With different rents, only 1 stall in a lane can equal the lane's minimum.
- **The answer is where a lane minimum sits on top of a column maximum.**
- **There seems to be at most 1 fair stall** in every example. We will see why.

**A wrong turn first.** The words "smallest" and "largest" swap places very easily when we code in a hurry. Someone writes "the highest in its lane and the lowest in its column". On Example 1, the lane maximums are 11, 15 and 14, all in column 3, and column 3 is `11, 15, 14`, whose minimum is the 11 in lane 1. So this code prints `1 3`. **But this gives the wrong answer!** The answer is `2 2`. The reversed pair is a real thing with its own answer, and on most grids that answer is a different stall or none at all. **Lesson: before writing a comparison, say aloud which direction it looks along and whether it wants the smaller or the larger value.**

**A second wrong turn.** Someone gets rule 2 right but compares each stall with the maximum of its lane in rule 1 by mistake. "Highest of its lane and highest of its column" is true for exactly 1 stall in any grid: the dearest stall of the whole grid, because nothing anywhere is dearer. On Example 1 that prints `2 3`, the 15. On Example 2, where the answer is `NONE`, it prints `1 2`, the 4. **But this gives the wrong answer!** **Lesson: a rule that is true for the global maximum of every grid cannot be the right rule for a question whose answer can be empty.** If your code never prints `NONE` on random tests, suspect the rule.

### Brute force

The plain way follows the definition stall by stall: for every stall, scan its lane and its column.

```
for each stall (i, j):
    lowest  = true
    for k in 0 .. m-1: if a[i][k] < a[i][j]: lowest = false
    highest = true
    for k in 0 .. n-1: if a[k][j] > a[i][j]: highest = false
    if lowest and highest: print (i + 1, j + 1)
if nothing was printed: print NONE
```

It is correct: it checks exactly the 2 rules of the statement.

How slow is it? Each of the `n · m` stalls costs `n + m` steps, so the total is `n · m · (n + m)`. Here the **shape** of the grid matters a lot:

- A square grid of `316 x 316` has about `10^5` stalls, each costing `632` steps: about `6.3 · 10^7` steps in all. That is fast.
- A grid of 1 lane with `10^5` stalls has each stall costing `10^5 + 1` steps: about `10^10` steps. A C++ version takes about 4 seconds on it against a 1 second limit, and on 1 column of `10^5` stalls, where each step jumps to another row in memory, it takes over 15 seconds.

So the worst case is the long thin grid, and the tests include it. Whenever a limit is given as `n · m ≤ 10^5` with no bound on each side, remember that `n + m` can be as large as `n · m + 1`.

Where is the waste? Every stall of lane `i` rescans lane `i` and finds the same minimum again. Every stall of column `j` rescans column `j` and finds the same maximum again. The same `n + m` numbers, the lane minimums and the column maximums, are recomputed `n · m` times.

### Optimal

Compute those numbers once.

**Pass 1.** For every lane `i`, `rowMin[i] = min(a[i][0], ..., a[i][m - 1])`.

**Pass 2.** For every column `j`, `colMax[j] = max(a[0][j], ..., a[n - 1][j])`.

**Pass 3.** For every stall, it is fair exactly when `a[i][j] == rowMin[i]` and `a[i][j] == colMax[j]`. Print `i + 1` and `j + 1` for each fair stall in row-major order, or `NONE` if none was printed.

Each pass reads every stall once, so the total is about `3 · n · m` steps, `3 · 10^5` at the limit, whatever the shape of the grid.

Let's walk Example 1:

- Pass 1: `rowMin = [2, 10, 1]`.
- Pass 2: `colMax = [13, 10, 15, 12]`.
- Pass 3: lane 1 needs rent 2 and column `j` needs `colMax[j]`. The 2 is in column 2, where the maximum is 10: no. Lane 2 needs rent 10; it is in column 2, whose maximum is 10: **yes**, print `2 2`. Lane 3 needs rent 1; it is in column 4, whose maximum is 12: no.

And Example 2, `1 4 / 3 2`: `rowMin = [1, 2]` and `colMax = [3, 4]`. The 1 is in column 1, whose maximum is 3; the 2 is in column 2, whose maximum is 4. No match: `NONE`.

**Why is there at most 1 fair stall?** Suppose 2 different stalls are fair: `P` in lane `r1`, column `c1`, and `Q` in lane `r2`, column `c2`.

- If `r1 = r2`, both are the minimum of the same lane. With different rents a lane has only 1 minimum, so `P` and `Q` are the same stall.
- If `c1 = c2`, both are the maximum of the same column, and the same argument applies.
- Otherwise the lanes differ and the columns differ. Look at the stall `X` in lane `r1`, column `c2`. `P` is the minimum of lane `r1`, and `X` is another stall of that lane, so `P < X`. `Q` is the maximum of column `c2`, and `X` is another stall of that column, so `X < Q`. Together, `P < Q`.
- Now look at the stall `Y` in lane `r2`, column `c1`. `Q` is the minimum of lane `r2`, so `Q < Y`. `P` is the maximum of column `c1`, so `Y < P`. Together, `Q < P`.

`P < Q` and `Q < P` cannot both hold, so 2 fair stalls are impossible. **There is at most 1.** The proof uses "different rents" in every strict `<`: with equal rents allowed, a grid where every rent is 5 makes every stall fair.

Let's see the proof on numbers. In Example 1, pretend the 1 in lane 3, column 4 were also fair, next to the real one, the 10 in lane 2, column 2. Take `X` in lane 3, column 2: that is the 7. It is in the lane of the 1, so `1 < 7`; it is in the column of the 10, so `7 < 10`. Then take `Y` in lane 2, column 4: that is the 12. It is in the lane of the 10, so `10 < 12`, and for the 1 to be fair, `12 < 1` would have to hold, which is false. The 1 fails exactly where the proof says a second fair stall must fail.

> **Note:** Because the answer has at most 1 stall, some people stop at the first match. That is fine here, but the loop over all stalls costs nothing extra in big-O, keeps the code close to the statement, and stays correct for a follow-up with equal rents, where many stalls can be fair. We print every match.

**C++.**

```cpp
vector<int> rowMin(n), colMax(m);
for (int i = 0; i < n; i++) {
    int best = g[i][0];
    for (int j = 1; j < m; j++) best = min(best, g[i][j]);
    rowMin[i] = best;
}
for (int j = 0; j < m; j++) {
    int best = g[0][j];
    for (int i = 1; i < n; i++) best = max(best, g[i][j]);
    colMax[j] = best;
}
// then: fair when g[i][j] == rowMin[i] && g[i][j] == colMax[j]
```

Each running value starts from the first real element of its lane or column, not from 0. A start of 0 would be wrong for the minimum, because all rents are at least 1 and 0 would win every comparison.

**Java.**

```java
int[] rowMin = new int[n], colMax = new int[m];
for (int i = 0; i < n; i++) {
    int best = g[i][0];
    for (int j = 1; j < m; j++) best = Math.min(best, g[i][j]);
    rowMin[i] = best;
}
for (int j = 0; j < m; j++) {
    int best = g[0][j];
    for (int i = 1; i < n; i++) best = Math.max(best, g[i][j]);
    colMax[j] = best;
}
// then: fair when g[i][j] == rowMin[i] && g[i][j] == colMax[j]
```

The same steps. `new int[n]` fills the array with 0, which is exactly the trap above, so the code sets every entry from real rents before it is used.

**Complexity boxes.** The brute force is `O(n · m · (n + m))`. Sorting each lane would give its minimum in `O(m log m)`, but we only need the minimum, which 1 scan gives in `O(m)`. A heap or binary search has nothing to offer either. `O(n · m)` is the best possible, because a stall we never read could be the only fair one, so every rent must be read at least once.

## Writing The Solution

The idea is 2 precomputed arrays and 1 comparison per stall. Sanity checks first:

- Is `rowMin` a **minimum** over a **row**, and `colMax` a **maximum** over a **column**?
- Do both running values start from a real rent, not from 0?
- Does pass 3 compare with both arrays, joined by `&&`?
- Are the printed positions `i + 1` and `j + 1`?
- Is `NONE` printed when nothing matched, and only then?
- Is the output in row-major order: `i` in the outer loop, `j` in the inner loop?

**About the input size.** Up to `10^5` rents of up to 10 digits, so the input can reach several hundred KB. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`; Java uses the small `In` class with a `BufferedReader` and a `StringTokenizer`.

**About thin grids.** `vector<vector<int>> g(n, vector<int>(m))` with `n = 10^5` and `m = 1` makes `10^5` tiny vectors. That works within the limits, but each has its own small allocation. The C version keeps the grid in 1 flat block and reads stall `(i, j)` at `g[i * m + j]`, which is the same grid with no per-row cost. It also computes both arrays in a single pass over the grid: every rent updates its lane's minimum and its column's maximum.

**Test it against the brute force.** A stress test on random grids up to 6 x 6 is not enough on its own, because random grids rarely have a fair stall: for a random 6 x 6 grid the chance is only about 1 in 77, so both a correct and a reversed solution print `NONE` again and again. Build tests that **plant** a fair stall instead: give one lane only rents above a chosen value, give one column only rents below it, and put the chosen value where they cross. Also plant the reversed shape, which is the test that catches swapped rules.

[[code-tabs]]

The C++ and Java programs match step by step: read the grid, pass 1 for the lane minimums, pass 2 for the column maximums, pass 3 to print the matches, then `NONE` if the output is still empty. Python does the same with `min(g[i])` and a `max` over a column. JavaScript keeps the rents in 1 flat array and updates both arrays in 1 loop, like C.

## Testing / Reflection

Let's run the code on Sample 1. We watch the lane minimums, then the column maximums, fill up, and then the 1 stall that matches both.

[[visual:fair-stall-dry-run]]

`row_min` becomes `2, 10, 1` and `col_max` becomes `13, 10, 15, 12`. Only lane 2, column 2 matches, so the output is `2 2`.

**Time complexity:** `O(n · m)`: 3 passes over the grid, about `3 · 10^5` steps at the limit, against up to `10^10` for the brute force on a 1-lane grid.

**Space complexity:** `O(n · m)` for the grid, plus `O(n + m)` for the 2 arrays.

Interesting observations:

- **A per-cell question that depends only on its row and its column** can almost always be answered with 1 precomputed value per row and 1 per column. This is the same move as marking rows and columns in place, another pattern of this chapter.
- **Such a stall is called a saddle point.** Along its row it is the lowest point, along its column the highest, like the middle of a horse's saddle.
- **At most 1, with different values.** The proof only needs 2 auxiliary stalls, the 2 other corners of the rectangle the 2 candidates would span.
- **With equal values, many saddle points can exist,** and they then all have the same value. So the "at most 1" fact really depends on the distinct rents.
- **The thin grid is the worst case for the brute force,** not the square one. Under a limit on `n · m`, always ask what `n + m` can be.

How we tested it:

- The brute force checked every small test.
- Planted fair stalls at random places, at the top-left and at the bottom-right corner, check the position printing and the 1-based numbers.
- Grids with a planted reversed stall, and Sample 1, catch the swapped rules.
- Grids whose answer is `NONE` (most random grids, Sample 2) catch the solution that compares with the lane maximum, because it never prints `NONE`.
- 1-lane and 1-column grids check that rule 2 or rule 1 becomes trivial without breaking anything.
- 1-lane and 1-column grids with `10^5` stalls make the rescan-every-stall idea time out.
- Rents up to `10^9` check that nothing overflows.

Common mistakes:

- Swapping the rules: maximum of the row and minimum of the column.
- Comparing with the row maximum, which always finds the dearest stall of the grid.
- Starting a running minimum at 0.
- Printing 0-based positions.
- Forgetting `NONE`, or printing it together with a stall.
- Rescanning the lane and the column for every stall, which is fine for square grids and far too slow for thin ones.

Related problems in this chapter: `count-sorted-grid-at-most` (a sorted grid, where a fact about a row and a fact about a column are used together to walk), `zero-rows-cols-marking` (per-row and per-column flags computed once and then applied to every cell) and `layer-sums-rings` (a per-cell question answered from a value attached to the cell's ring).

Interview follow-ups:

- **What if rents can repeat?** The same 3 passes still find every stall that equals its lane minimum and its column maximum; there can now be many, all with the same rent. Print them all in row-major order.
- **What about the reversed stall, the highest of its lane and the lowest of its column?** Swap `min` and `max`: `rowMax` and `colMin`. The same proof shows there is at most 1.
- **What if only the count of such stalls is needed?** Count instead of printing; with different rents it is 0 or 1.
- **What if the grid is a payoff table of a game?** The largest of the lane minimums is the best a lane chooser can guarantee, and the smallest of the column maximums is the best a column chooser can guarantee. A saddle point exists exactly when these 2 numbers are equal, and then the saddle point's value is that number. Check it on Example 1: the largest lane minimum is 10 and the smallest column maximum is 10.
- **What if rents change one at a time and we must answer after each change?** Keep a multiset (or a heap with lazy deletion) for every lane and every column, so each minimum and maximum updates in `O(log)` time, and keep track of which lanes currently have a matching stall.

**Revision card:** `rowMin[i]` and `colMax[j]` in 1 or 2 passes; a stall is fair when `a[i][j] == rowMin[i] == colMax[j]`; at most 1 with different rents (corner stalls `(r1, c2)` and `(r2, c1)` give `P < Q < P`); `O(n · m)`; `NONE` when empty; never rescan per stall.

**When a question about 1 cell depends only on its row and its column, compute 1 number per row and 1 per column first, and every cell becomes a 2-comparison check.**
