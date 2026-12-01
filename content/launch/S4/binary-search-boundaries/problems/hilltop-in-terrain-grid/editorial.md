## Problem

**Given an `n × m` grid of different heights and `q` strips of columns `c1..c2` (all rows), run the stated rule on each strip: take the middle column, find its highest cell, move toward a higher left or right neighbour (left is checked first), and stop when neither is higher. Print the cell where the rule stops.**

```
Input:
4 6 3
65 68 47 30 52 77
75 82 60 69 89 90
14 32 56 70 50 21
24 66 44 57 53 81
1 6
3 6
1 3

Output:
2 2
3 4
2 2
```

For strip `1 6`, the middle column is 3. Its highest cell is 60 in row 2, and both neighbours in row 2, 82 and 69, are higher; the rule looks left first, so it keeps columns 1 to 2. Column 1's highest cell is 75 in row 2, and its right neighbour 82 is higher, so it moves to column 2. Column 2's highest cell is 82 in row 2, higher than 75 and 60: the rule stops at row 2, column 2. The highest cell of the strip, 90 at row 2, column 6, is also a hilltop, but the rule never goes there.

## Understand The Problem

Let's not jump to code. This is a ⭐ stretch problem, and the code is short; the work is in being exact and in knowing why the rule can be trusted. Let's read it 1 piece at a time.

- **A grid of heights, all different.** No 2 cells have the same height, so "higher" is never a tie, and every column has exactly 1 highest cell.
- **A strip keeps every row,** but only the columns `c1` to `c2`. It is a vertical band of the map.
- **A hilltop is judged inside the strip.** A cell is a hilltop when it is higher than its up, down, left and right neighbours **that lie inside the strip**. A column just outside the strip is a wall: it does not count, even if it is much higher.
- **The rule is fixed.** It starts with `lo = c1` and `hi = c2`, takes `mid` rounded down, uses the highest cell of column `mid`, **checks the left neighbour first**, then the right one, and stops when neither is higher.
- **We print the rule's cell, not just any hilltop.** A strip can have many hilltops. **This is important**: the highest cell of the strip is always a hilltop, but it is usually not the answer.

> **Note:** In an interview, "find a peak in a 2D grid" usually means "any peak", and an answer that prints a different peak is still right. Here the output is the exact cell of 1 stated procedure, so ask yourself the same question an interviewer would want you to ask: "does any correct answer count, or one particular answer?" When it is one particular answer, every detail of the procedure (rounding of `mid`, left before right, the walls) is part of the specification.

The shape of the program:

```
read the grid
for each strip (c1, c2):
    run the ranger's rule on columns c1..c2
    print the cell where it stops
```

### Neighbours at the edges

A cell can have fewer than 4 neighbours inside a strip, and that is where small mistakes hide. A cell in row 1 has no "up" neighbour, and a cell in row `n` has no "down" neighbour. A cell in column `c1` has no "left" neighbour **inside the strip**, even when column `c1 - 1` exists on the map; the same for column `c2` and "right". A strip of 1 column has no left or right neighbours at all, so its hilltop is simply the highest cell of that column. And a map of 1 row has no up or down neighbours, so a hilltop there is a cell higher than its left and right neighbours: the 1D peak of the previous chapter.

### Questions about the input

- How big is the map? **`n · m ≤ 10^5`.** It can be 1 row of `10^5` cells, 1 column of `10^5` cells, or a square of about `316 × 316`.
- Are heights different? **Yes, all of them.** So we never need a tie rule.
- How big is a height? **From 1 to `10^9`.** It fits in an `int`; we only compare heights, never add them.
- How many strips? **Up to `10^5`.** Whatever we do per strip happens up to `10^5` times.
- How wide is a strip? **From 1 column (`c1 = c2`) to the whole map.**

### Questions about the output

- What is printed? **2 integers per strip: the row and the column, both 1-based.**
- Does the rule always stop with an answer? **Yes,** the statement promises it, and we will prove it below. A strip never gets "no answer".
- Is the answer unique? **Yes,** because the rule is fully fixed and heights are different.

These questions are short, but they matter. "`n · m ≤ 10^5`" with "`10^5` strips" tells us how much work 1 strip may cost. "Walls" tells us which neighbours to compare. "1-based" tells us to add 1 when we print, if we store 0-based.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few inputs by hand. Every idea below will be tested on them.

**Example 1:** Sample 1, strip `1 6` → `2 2`.

**Why this example?** At the first step both neighbours are higher, so it checks the "left first" order. The rule moves left, then right, then stops: 3 steps, every kind of move. And the strip's highest cell, 90, is somewhere else, so it checks that we print the rule's cell.

**Example 2:** Sample 2, a map of 1 row `3 1 4 2 5 9 6`, strip `1 7` → `1 1`.

**Why this example?** With 1 row, every column's highest cell is its only cell, so the rule becomes the 1D peak search. It walks left twice and stops at column 1, and never sees the 9. It shows that the rule finds **a** hilltop, not the highest one.

**Example 3:** Sample 2, strip `2 3` → `1 3`.

**Why this example?** Column 2 holds 1, and column 1, just outside the strip, holds the higher 3. Inside the strip, column 1 is a wall and must be ignored, so the rule looks right instead. Any code that compares with the map's neighbours gets this wrong.

**Example 4:** A `3 × 3` map with rows `2 1 4`, `7 5 6`, `9 3 8`, strip `1 3` → `3 1`.

**Why this example?** Column 2's highest cell is 5 in row 2, and both row-2 neighbours, 7 and 6, are higher. The rule goes left and ends at `3 1`; a rule that looks right first ends at `3 3`. It is the smallest map that shows why the order matters.

**Example 5:** Sample 3, a `3 × 2` map with rows `5 1`, `2 6`, `4 3`, strip `1 2` → `1 1`.

**Why this example?** The strip has 2 columns, so `mid = 1 + (2 - 1) / 2 = 1`, rounded down to the left column. Its highest cell, 5, beats its right neighbour 1, and the rule stops there, although the 6 in column 2 is higher. Rounding up would probe column 2 first and print `2 2`.

Let's do Example 1 by hand, from the start. First we need each column's highest cell, because the rule asks for it at every step.

- Column 1: `65, 75, 14, 24`: highest 75, row 2.
- Column 2: `68, 82, 32, 66`: highest 82, row 2.
- Column 3: `47, 60, 56, 44`: highest 60, row 2.
- Column 4: `30, 69, 70, 57`: highest 70, row 3.
- Column 5: `52, 89, 50, 53`: highest 89, row 2.
- Column 6: `77, 90, 21, 81`: highest 90, row 2.

Now the rule on strip `1 6`:

1. `lo = 1`, `hi = 6`, `mid = 1 + (6 - 1) / 2 = 3`. Column 3's highest is 60 in row 2. Left: is `H[2][2] = 82 > 60`? Yes. So `hi = 2`.
2. `lo = 1`, `hi = 2`, `mid = 1`. Column 1's highest is 75 in row 2. Left: `mid = c1`, there is no left neighbour in the strip. Right: is `H[2][2] = 82 > 75`? Yes. So `lo = 2`.
3. `lo = 2`, `hi = 2`, `mid = 2`. Column 2's highest is 82 in row 2. Left: is `75 > 82`? No. Right: is `H[2][3] = 60 > 82`? No. Stop: the answer is row 2, column 2.

Is `(2, 2)` really a hilltop? Up is 68, down is 32, left is 75, right is 60. All lower than 82. Yes.

Observations:

- **Each step needs the highest cell of 1 column.** That is the only expensive part of a step; the rest is 2 comparisons.
- **The highest cell of a column does not depend on the strip.** Every strip keeps all rows, so column 3's highest cell is 60 in row 2 for every group that asks. We can find it once.
- **Each step halves the range.** Like every binary search, the rule throws away about half of `lo..hi` at each step, so a strip of width `w` takes at most `floor(log2 w) + 1` steps: at most 17 for `w = 10^5`.
- **The loop has the shape of the chapter's plain search.** `lo <= hi`, `mid` rounded down, "found: stop", else move `lo` or `hi` past `mid`. The difference is the test: instead of comparing with a target, it compares with the 2 neighbours.
- **The answer must be simulated exactly.** Any other peak-finding method, even a correct one, can stop on a different hilltop.

### How many steps, exactly?

Let the range `lo..hi` have `w` columns. Then `mid - lo = (w - 1) / 2` and `hi - mid = w / 2`, both rounded down. A move left keeps `mid - lo` columns, a move right keeps `hi - mid`, and both are at most `w / 2`. So each step that does not stop at least halves the range, rounded down: `w → w / 2 → w / 4 → ...`, and after `floor(log2 w)` moves at most 1 column is left; the next step must stop (we will prove that it cannot move then). So a strip takes at most `floor(log2 w) + 1` steps.

Check it on Example 1: `w = 6`, so at most `floor(log2 6) + 1 = 3` steps. The left move kept `mid - lo = 2` columns, the right move kept 1, and the third step stopped: exactly 3. For `w = 10^5` the bound is `16 + 1 = 17`.

### A wrong turn: print the highest cell of the strip

The highest cell of the strip is higher than everything in the strip, so it is surely a hilltop. Why not print it? Run it on Example 1: the highest cell of strip `1 6` is 90 at row 2, column 6. The program prints **`2 6`. But this gives the wrong answer!** The answer is `2 2`.

**Lesson: read the output line as carefully as the input.** The task asks for the cell where the stated rule stops. A hilltop is necessary, but not sufficient.

### A second wrong turn: look right first

The rule's 2 checks look symmetric, and some learners write the right one first. Run it on Example 4: column 2's highest cell is 5 in row 2, its right neighbour 6 is higher, so the program moves right; column 3's highest is 8 in row 3, higher than its left neighbour 3: stop at `3 3`. The program prints **`3 3`. But this gives the wrong answer!** The answer is `3 1`.

**Lesson: when both neighbours are higher, the order of the 2 checks decides the path.** Copy the order from the statement, and keep the `else if`: both moves must never happen in 1 step.

### A third wrong turn: compare with the map's neighbours

Another slip is to test `mid > 1` and `mid < m` (or `mid > 0` and `mid < m - 1` in 0-based code) instead of `mid > c1` and `mid < c2`. Run it on Example 3, strip `2 3`. Column 2 holds 1; the map's left neighbour, column 1, holds 3, which is higher, so the program sets `hi = 1`. Now `lo = 2 > hi = 1`, the loop ends, and no cell was ever chosen. The program prints **garbage (`0 0` in our version). But this gives the wrong answer!** The answer is `1 3`.

**Lesson: inside a strip, the columns `c1 - 1` and `c2 + 1` are walls.** The rule never looks at them. It is the same lesson as "search only inside the stretch" from the other problems of this chapter.

### A fourth wrong turn: use any cell of the middle column

A tempting shortcut is to skip "the highest cell of the column" and use, say, the cell in row 1, as if the map were 1 row. Run it on the `2 × 1` map with rows `3` and `8`, strip `1 1`. The row-1 cell is 3, it has no left or right neighbour in the strip, so the shortcut stops at `1 1`. **But this gives the wrong answer!** The cell below, 8, is higher, so `1 1` is not even a hilltop, and the rule's answer is `2 1`.

**Lesson: the column's highest cell is what makes "up" and "down" safe.** The rule only compares left and right, and it can do that only because the cell it holds already beats every cell above and below it.

### Brute force

The plainest correct program follows the rule literally: at every step, scan all `n` cells of column `mid` to find the highest one.

```
for each strip (c1, c2):
    lo = c1, hi = c2
    while lo <= hi:
        mid = lo + (hi - lo) / 2
        r = 1
        for each row i:                       # n cells
            if H[i][mid] > H[r][mid]: r = i
        if mid > c1 and H[r][mid - 1] > H[r][mid]: hi = mid - 1
        else if mid < c2 and H[r][mid + 1] > H[r][mid]: lo = mid + 1
        else: print r, mid; stop
```

It is correct by definition: it is the rule.

How slow is it? A step costs `n` cell reads, and a strip has at most about `log2 m + 1` steps. The worst maps are tall and thin. With `n = 10^5` and `m = 1`, every strip is 1 column and 1 step, but that step reads `10^5` cells; `10^5` strips make `10^10` reads. Our largest tall test, `7 · 10^4` rows and `10^5` strips, is `7 · 10^9` reads; the C++ version runs for more than 5 seconds there, against a limit of 1 second.

**The shape of the map decides how slow it is.** On a `316 × 316` map, a step reads 316 cells and a strip takes at most 9 steps, so about 2844 reads per strip and about `2.8 · 10^8` for `10^5` strips: slow, but not hopeless in C++. On a `1 × 10^5` map, a step reads 1 cell and the brute force is fast. Only tall, thin maps make it hopeless. So a test plan for this problem must include tall maps on purpose: random square maps alone would let the slow program pass.

There is another slow but correct way to find **a** hilltop: scan the whole strip, `n · w` cells, for its highest cell. But as the first wrong turn showed, that is not the rule's cell. So the brute force for this problem is the literal rule, and the fix is to make each step cheap.

### Optimal

**Precompute the highest cell of every column, once.** Let `top[c]` be the row of the highest cell of column `c`. Computing it for all columns reads every cell once: O(n · m), at most `10^5` reads. Then a step of the rule is:

```
r = top[mid]
here = H[r][mid]
compare H[r][mid - 1] and H[r][mid + 1] with here (inside the strip only)
```

That is O(1), so a strip costs O(log m), and all strips together O(q log m): at most about `1.7 · 10^6` steps.

That is the speed. But a careful reader should not trust a rule because the statement says so. Let's prove the 2 promises: **the rule never runs out of columns before it stops**, and **the cell where it stops is a hilltop**. This is the part of the problem that makes it a ⭐.

**The worry.** Every time the rule moves, it throws away the column `mid`. What if it moves left from `mid = lo`? Then `hi = mid - 1 = lo - 1`, the range is empty, and the loop ends without an answer. The proof must show that this never happens.

**Walls.** At any moment, call column `lo - 1` the **left wall** (when `lo > c1`) and column `hi + 1` the **right wall** (when `hi < c2`). A wall is always a column the rule has already probed, because `lo` and `hi` only change to `mid + 1` and `mid - 1`.

**Claim 1 (the wall rule).** Whenever there is a left wall, column `lo` holds a cell that is higher than **every** cell of the left wall. Whenever there is a right wall, column `hi` holds a cell higher than every cell of the right wall.

Proof. At the start there are no walls, so there is nothing to show. The left wall changes only in a step that sets `lo = mid + 1`. That step happened because `H[r][mid + 1] > H[r][mid]`, where `r = top[mid]`, so `H[r][mid]` is the highest cell of column `mid`. So the cell `(r, mid + 1)` is higher than every cell of column `mid`. After the step, column `mid` is the new left wall and column `mid + 1` is the new `lo`: the claim holds. A step that sets `hi = mid - 1` does not touch the left wall or `lo`, so the claim stays true for the left side. The right side is the same argument, mirrored.

**Claim 2 (the range never empties).** Suppose the rule is at a step with `lo ≤ mid ≤ hi`, and it moves left. It moves left only when `mid > c1` and `H[r][mid - 1] > H[r][mid]`. Could `mid` be equal to `lo`? Then `lo > c1`, so there is a left wall, column `lo - 1 = mid - 1`. By Claim 1, column `lo` holds some cell `X` higher than every cell of the wall. Now put the numbers in a row:

```
H[r][mid - 1]  >  H[r][mid]  >=  X  >  every cell of column mid - 1  >=  H[r][mid - 1]
```

The first `>` is the reason for moving left. The `>=` holds because `H[r][mid]` is the highest cell of column `mid = lo`, and `X` is a cell of that column. The next `>` is Claim 1. The last `>=` holds because `H[r][mid - 1]` is a cell of column `mid - 1`. So `H[r][mid - 1] > H[r][mid - 1]`: impossible. So when the rule moves left, `mid > lo`, and the new `hi = mid - 1` is still `≥ lo`. The same argument, mirrored, shows that a move right always keeps `lo ≤ hi`.

So the range is never empty while the rule runs. And every step that does not stop makes the range smaller. So after at most `w` steps, in fact at most `floor(log2 w) + 1`, the rule must take the third branch: it stops.

**Claim 3 (the stop cell is a hilltop).** When the rule stops at `(r, mid)`:

- **Up and down:** `r = top[mid]`, so `H[r][mid]` is the highest cell of its column; the cells above and below it are lower (heights are different).
- **Left:** either `mid = c1`, and the left neighbour is outside the strip, or `H[r][mid - 1] > H[r][mid]` was false, which means `H[r][mid - 1] < H[r][mid]`.
- **Right:** the same, with `mid = c2` or `H[r][mid + 1] < H[r][mid]`.

So the cell is higher than all of its neighbours inside the strip: a hilltop. That finishes the proof.

Let's watch the walls in Example 1. After step 1 (`hi = 2`), the right wall is column 3, and Claim 1 says column 2 holds a cell higher than all of column 3: indeed `82 > 60`, and 60 is the highest of column 3. After step 2 (`lo = 2`), the left wall is column 1, and column 2 holds 82, higher than all of column 1 (whose highest is 75). Now `lo = hi = 2`, the range has 1 column with walls on both sides, and Claim 2 says the rule cannot step into either wall. It stops on column 2, exactly as we found by hand.

And Example 2, the 1-row map `3 1 4 2 5 9 6`: step 1 probes column 4 (`2`), moves left because `4 > 2`, and column 4 becomes the right wall; column 3 holds 4, higher than the wall's 2. Step 2 probes column 2 (`1`), moves left because `3 > 1`; now the right wall is column 2 and column 1 holds 3, higher than 1. Step 3 probes column 1: no left neighbour in the strip, and `1 < 3` on the right: stop. The 9 was in the half thrown away at step 1, and the proof never needed it: the rule only promises **a** hilltop.

Example 4 shows the "both higher" case under the same lens. Column 2's highest cell is 5 in row 2; both 7 and 6 are higher, the rule moves left, and column 2 becomes the right wall. Claim 1 says column 1 must hold a cell higher than all of column 2, whose highest is 5: column 1 holds 7 and 9, so it does. At the next step, column 1's highest is 9 in row 3; its right neighbour inside the strip is `H[3][2] = 3`, lower, and there is no left neighbour: stop at `3 1`. Up is 7, and there is no down neighbour. A hilltop.

**Here is the program's core in C++.** The map is stored flat: the cell `(r, c)`, 0-based, is `H[r * m + c]`.

```cpp
vector<int> top(m, 0);
for (int c = 0; c < m; c++) {
    int best = 0;
    for (int r = 1; r < n; r++)
        if (H[(size_t)r * m + c] > H[(size_t)best * m + c]) best = r;
    top[c] = best;
}
// 1 strip, c1 and c2 already 0-based:
int lo = c1, hi = c2;
int ar = -1, ac = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int r = top[mid];
    int here = H[(size_t)r * m + mid];
    if (mid > c1 && H[(size_t)r * m + mid - 1] > here) {
        hi = mid - 1;
    } else if (mid < c2 && H[(size_t)r * m + mid + 1] > here) {
        lo = mid + 1;
    } else {
        ar = r;
        ac = mid;
        break;
    }
}
// print ar + 1 and ac + 1
```

**And in Java.**

```java
int[] top = new int[m];
for (int c = 0; c < m; c++) {
    int best = 0;
    for (int r = 1; r < n; r++)
        if (H[r * m + c] > H[best * m + c]) best = r;
    top[c] = best;
}
// 1 strip, c1 and c2 already 0-based:
int lo = c1, hi = c2;
int ar = -1, ac = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int r = top[mid];
    int here = H[r * m + mid];
    if (mid > c1 && H[r * m + mid - 1] > here) {
        hi = mid - 1;
    } else if (mid < c2 && H[r * m + mid + 1] > here) {
        lo = mid + 1;
    } else {
        ar = r;
        ac = mid;
        break;
    }
}
// print ar + 1 and ac + 1
```

`r * m + c` is at most `n · m - 1 < 10^5`, so `int` indexes are safe in Java; the C++ version uses `size_t` out of habit. The `ar = -1` start is never printed, by Claim 2, but it makes a bug visible at once if the loop ever does end without a stop.

> **Note:** The proof pattern here is worth keeping: **an invariant about the walls**. Many binary searches look like "go toward the better side", and the honest question is always "can the side I go to be empty, or can I cross the wall?" Write down what each move guarantees about the column it leaves behind (here: "the new edge column beats the whole wall"), and the impossible inequality chain follows.

**How much work is this?** Reading the map and computing `top`: about `10^5` steps. Each strip: at most 17 steps of 2 comparisons. For `10^5` strips: about `1.7 · 10^6` steps. Against the `10^10` cell reads of the brute force at the limits.

## Writing The Solution

If the rule, the walls and `top` are clear, the code is short. Sanity checks first:

- Do we convert `c1` and `c2` to 0-based once, and add 1 to the row and the column when printing?
- Is `top[c]` the row of the **highest** cell of column `c`, computed once before the strips?
- Is `mid = lo + (hi - lo) / 2`, rounded down?
- Do we check the left neighbour first, with `mid > c1`, and the right one second, with `mid < c2`, in an `if ... else if`?
- Do we compare with `here = H[top[mid]][mid]`, and read the neighbours in the same row `r = top[mid]`?
- Do we stop (and record the cell) only in the third branch?
- Does sample 1 give `2 2`, `3 4`, `2 2`, and sample 2 give `1 1`, `1 1`, `1 3`?

**About storing the map.** `n` and `m` vary a lot: `1 × 10^5`, `10^5 × 1` or `316 × 316`. A flat array of `n · m` ints, with the cell `(r, c)` at `r * m + c`, works for all shapes without allocating `n` small rows. Computing `top` walks each column with stride `m`; for `10^5` cells that is fast in every language.

**About the input.** Up to `10^5` heights and `2 · 10^5` strip numbers. In C++ use `ios::sync_with_stdio(false)` and `cin.tie(nullptr)` and build the output in 1 string. In Java, the `In` class and a `StringBuilder`. In Python, `sys.stdin.buffer.read().split()` once, and 1 `write` at the end.

**What each version does.** All 5 store the map flat, compute `top` with 1 pass over every column, and run the same loop per strip. Python reads `H[r * m + mid - 1]` directly; there is no need for a 2D list. The C version uses `long` for `r * m + c` out of caution, though the product is below `10^5`.

**A self-check you can leave in while testing.** After the loop, check the 4 neighbours of the answer that lie inside the strip and the map, and stop the program loudly if one of them is higher. It costs O(1) per strip, it turns a silent wrong answer into a crash on the first bad strip, and it tests Claim 3 directly. Remove it, or keep it behind a debug flag, before you submit.

**Test it against the brute force.** A stress loop with maps of 1 to 6 rows and 1 to 9 columns, random distinct heights, and random strips checks the precomputation against the literal rule. Add maps where odd columns hold the tallest cells ("both neighbours higher" happens often there), and maps that rise to one side, so the rule walks to a wall. Our brute force also checks Claim 3 on every answer: it asserts that the cell beats each neighbour inside the strip.

[[code-tabs]]

All 5 versions precompute `top` once and then run the ranger's rule exactly: left check first, right check second, stop otherwise.

## Testing / Reflection

Let's run the code on Sample 1 and watch every step and every stop.

[[visual:ranger-hilltop-dry-run]]

Strip `1 6` takes 3 steps: column 3 (60, both neighbours higher, go left), column 1 (75, right neighbour higher, go right), column 2 (82, stop). Strip `3 6` stops at once on column 4, whose highest cell 70 beats 56 and 50. Strip `1 3` stops at once on column 2, the same 82 as before. Each step is 1 lookup in `top` and at most 2 comparisons.

**Time complexity:** O(n · m) once to read the map and compute `top`, then O(log m) per strip: at most `floor(log2 (c2 - c1 + 1)) + 1` steps of O(1). In total O(n · m + q log m).

**Space complexity:** O(n · m) for the map and O(m) for `top`.

Interesting observations:

- **A binary search does not need a sorted array.** It needs a test that tells it which half still holds an answer. Here the test is "is a neighbour higher than the best cell of this column?"
- **The column's highest cell does the 2D work.** It makes "up" and "down" automatic, so the rule only has to think in 1 dimension, left and right.
- **The proof is a wall invariant.** Each move leaves behind a wall that the new edge column beats completely, so the rule can never step into a wall, and the range can never empty.
- **Precompute what does not depend on the query.** Every strip keeps all rows, so `top[c]` is shared by all `10^5` strips.
- **Binary search on structure, not on an answer value.** In the previous problem we searched a value with a monotone count. Here no value is monotone; the search works because of a local fact (a higher neighbour) and a global guarantee (the wall invariant).
- **"A hilltop" and "the rule's hilltop" are different specifications.** The highest cell of the strip is a hilltop, but it is the wrong output.

How we tested it:

- The brute force, the literal rule with a full column scan at every step, checked every small test and asserted that each answer is a hilltop.
- Maps where odd columns are tall and even columns are short make "both neighbours higher" common, and catch a right-first rule.
- Strips next to higher columns outside them, and strips that start at column 1 or end at column `m`, catch comparisons with the map's neighbours.
- 2-column strips and many random strips catch a middle rounded up.
- Maps of 1 row, maps of 1 column, and maps that rise to the right or to the left check the 1D case and walks to the walls.
- A `316 × 316` map, a `1 × 10^5` map, a `10^5 × 1` map, a test with `10^5` strips, and tall thin maps with `10^5` strips check the limits and catch the full column scan.

Common mistakes:

- Printing the highest cell of the strip, or any other hilltop, instead of the rule's cell.
- Checking right before left, or writing 2 separate `if`s so that both moves can happen in 1 step.
- Testing `mid > 0` and `mid < m - 1` instead of the strip's walls `mid > c1` and `mid < c2`.
- Rounding `mid` up, which probes different columns.
- Using a cell of the middle column that is not its highest, so the stop cell may lose to the cell above or below it.
- Scanning the column at every step for every strip, instead of computing `top` once.
- Forgetting the `+ 1` when printing 0-based rows and columns.

Related problems in this chapter: `hill-road-milestone` (a 1D bitonic list: find the peak, then search each side), `first-tall-enough-pole` (a search on a precomputed running maximum), `kth-across-three-counters` (precomputing counts that every query shares) and `median-of-two-shelves-segments` (a search that must stay inside a stretch). From the previous chapter, `mountain-peak-index` is the 1D peak search this rule grows out of.

Interview follow-ups:

- **What if any hilltop of the whole map is enough, and there is only 1 query?** Run the rule once on `1..m` without precomputing: O(n log m), since only about `log m` columns are ever scanned. An O(n + m) method also exists that halves rows and columns in turn and keeps a "best cell seen so far", but its proof is longer.
- **What if the strips were horizontal (all columns, rows `r1..r2`)?** Swap the roles: precompute each row's highest cell and binary search on rows.
- **What if a query is any rectangle, rows `r1..r2` and columns `c1..c2`?** Then the highest cell of a column depends on the rows, and `top` cannot be shared. A range maximum structure per column (a sparse table) gives each column's highest cell in a row range in O(1), so each step stays O(1) after O(n · m log n) preprocessing.
- **What if heights can repeat?** The same rule, with the same strict `>`, still stops, and its cell is "not lower than" every neighbour; the proof goes through with `≥` in place of `>` at the right places. But the highest cell of a column is no longer unique, so the statement would have to say which one to use (for example, the topmost), or the output is not unique.
- **How many hilltops can a strip have?** Many. A checkerboard of tall and short cells makes about half of all cells hilltops, so "any hilltop" is a weak promise and "this rule's hilltop" is the only way to make the output unique.
- **Why columns and not rows?** Either works. Halving the longer side keeps the number of steps at `log` of the larger dimension; with `top` precomputed, the per-step cost is O(1) either way.

**Revision card:** precompute `top[c]`, the row of each column's highest cell; per strip run `lo = c1, hi = c2`, `mid` rounded down, compare `H[top[mid]][mid]` with the left neighbour (if `mid > c1`) then the right one (if `mid < c2`), move toward a higher one, else stop; the wall invariant proves the range never empties and the stop cell is a hilltop; O(n · m + q log m).

**A binary search is trustworthy when every move leaves behind a wall that the remaining range provably beats: write that invariant down, and both "it always stops" and "where it stops is correct" follow from 1 short chain of inequalities.**
