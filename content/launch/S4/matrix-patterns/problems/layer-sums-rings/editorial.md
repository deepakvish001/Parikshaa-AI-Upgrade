## Problem

**Given an `n` by `m` grid of yields, print the total of each ring: ring 1 is the outer border, ring 2 is the border of what is left inside, and so on. Count every cell exactly once.**

```
Input:
4 5
3 1 4 1 5
9 2 6 5 3
5 8 9 7 9
3 2 3 8 4

Output:
60
37
```

Ring 1 is the 14 trees on the border: `3 1 4 1 5` on top, `3 9 4` down the right side, `3 2 3 8` along the bottom, and `9 5` up the left side. Together `14 + 16 + 16 + 14 = 60`. Ring 2 is the 2 by 3 block inside, `2 6 5` and `8 9 7`, which totals 37.

## Understand The Problem

Let's not jump to code. First let's see what a ring looks like, how many there are, and which cells belong to which ring.

The input is `n`, `m`, then `n` lines of `m` numbers. The output is 1 number per ring, ring 1 first.

**What is a ring?** Ring 1 is every cell in the first row, the last row, the first column or the last column. Remove it, and you have a smaller rectangle with `n - 2` rows and `m - 2` columns. Its border is ring 2. Keep going until nothing is left.

**How many rings?** Each ring removes 2 rows and 2 columns. We stop when the rows or the columns run out. So the count depends on the smaller side: **`(min(n, m) + 1) / 2`** with integer division. Check it:

- `4 by 5`: `min = 4`, `(4 + 1) / 2 = 2` rings. Matches the sample.
- `3 by 5`: `min = 3`, 2 rings, and the second is a single row of 3.
- `1 by 1`: 1 ring, 1 cell.
- `6 by 6`: 3 rings, the last is a 2 by 2 block.

**Which ring holds cell `(i, j)`?** Its distance to the nearest edge decides it. In 0-based indices, the distances are `i` (to the top), `j` (to the left), `n - 1 - i` (to the bottom) and `m - 1 - j` (to the right). The cell is in ring **`min(i, j, n - 1 - i, m - 1 - j) + 1`**.

The shape of the solution, before we know it:

```
top = 0, bottom = n - 1, left = 0, right = m - 1
while the rectangle is not empty: add its border once -> print -> shrink all 4 sides by 1
```

> **Note:** When a grid is cut into rings, the last ring is the special one. If the smaller side is odd, the last ring is a single row or a single column, and it has no "inside" and no "other side". Code for rings must be checked on that case.

### Questions about the input

- How big is the grid? **At most 2 · 10^5 cells,** each side up to 1000.
- How big is a yield? **From 0 to 10^9.**
- How big can a ring total be? **Ring 1 of a 1000 by 200 grid has `2 · 1000 + 2 · 200 - 4 = 2396` cells.** At `10^9` each, about `2.4 · 10^12`, and no ring can have more cells than that. That needs a 64-bit type. Even 3 cells of `10^9` pass the `int` limit of about `2.1 · 10^9`.
- Can the grid be a single row or column? **Yes.** Then there is exactly 1 ring, the whole line.

### Questions about the output

- How many lines? **Exactly `(min(n, m) + 1) / 2`.** A ring of 0s still prints `0`.
- Is the answer unique? **Yes.** Each cell is in exactly 1 ring.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the 4 by 5 grid above → `60`, `37`.

**Why this example?** It has 2 full rings with 4 sides each, so we see all 4 corner cases at work. The inner ring is 2 by 3: it has a top, a bottom and a right side, but no cell between its corners on the left.

**Example 2:** `1 1 1 1 1 / 1 7 8 9 1 / 1 1 1 1 1` → `12`, `24`.

**Why this example?** Ring 2 is a single row, `7 8 9`. Its top and bottom are the same row. A loop that adds "top row" and then "bottom row" without care adds 24 twice and prints 39.

**Example 3:** a 5 by 3 grid with border 2s and middle `5 6 7` → `24`, `18`.

**Why this example?** Now ring 2 is a single **column**. Its left and right are the same column. This is the other way to double count.

Let's hand-run ring 1 of Example 1, starting from index 0. The boundaries are `top = 0`, `bottom = 3`, `left = 0`, `right = 4`.

- Top row, row 0, columns 0 to 4: `3 + 1 + 4 + 1 + 5 = 14`.
- Right column, column 4, rows 1 to 3 (row 0 is done): `3 + 9 + 4 = 16`. Total 30.
- Bottom row, row 3, columns 3 down to 0 (column 4 is done): `8 + 3 + 2 + 3 = 16`. Total 46.
- Left column, column 0, rows 2 up to 1 (rows 3 and 0 are done): `5 + 9 = 14`. Total 60.

Now shrink: `top = 1`, `bottom = 2`, `left = 1`, `right = 3`.

- Top row, row 1, columns 1 to 3: `2 + 6 + 5 = 13`.
- Right column, column 3, row 2: `7`. Total 20.
- Bottom row, row 2, columns 2 down to 1: `9 + 8 = 17`. Total 37.
- Left column, column 1, rows from 1 up to 2, exclusive: none. Total 37.

Shrink again: `top = 2 > bottom = 1`. The loop ends. We printed 60 and 37. Check: all 20 cells add up to 97, and `60 + 37 = 97`. Nothing was lost or doubled.

Observations:

- **Each side starts where the previous side ended, plus 1.** The top row takes both top corners; the right column starts 1 row lower; the bottom row starts 1 column to the left; the left column skips both of its corners.
- **4 numbers describe the current ring:** `top`, `bottom`, `left`, `right`. Each ring moves all 4 inward by 1.
- **The last ring can be thin.** If `top == bottom`, it is 1 row; if `left == right`, it is 1 column; if both, 1 cell.
- **The sum of all ring totals equals the sum of the grid.** That is a free self-check.

### Brute force

There is a way without any boundaries: use the ring formula for each cell.

```
rings = (min(n, m) + 1) / 2
total = [0] * rings
for each cell (i, j):
    k = min(i, j, n - 1 - i, m - 1 - j)
    total[k] += a[i][j]
print total, 1 per line
```

It is clearly correct: every cell goes to exactly 1 ring, the one given by its distance to the nearest edge. It reads each cell once, so it is O(n · m), already fast. That is our `brute.py`. The 4-boundary walk is still the method to learn, because the same walk drives spiral printing, ring rotation and many other matrix problems in this chapter, where a formula per cell is not enough: there you need the cells of a ring **in order**.

> **Note:** A per-cell formula is a great checker for a boundary walk. If your walk and the formula disagree on a small random grid, the walk has a corner or middle bug.

### Optimal

The 4-boundary walk adds each ring side by side, in the order a spiral visits them:

```
top = 0, bottom = n - 1, left = 0, right = m - 1
while top <= bottom and left <= right:
    s = 0
    add a[top][left..right]                         // top row, both corners
    add a[top + 1..bottom][right]                   // right column, below the top corner
    if top < bottom: add a[bottom][right - 1..left] // bottom row, without the right corner
    if left < right: add a[bottom - 1..top + 1][left] // left column, without both corners
    print s
    top++, bottom--, left++, right--
```

Why the 2 `if` checks? Look at Example 2, ring 2: `top = bottom = 1`, `left = 1`, `right = 3`. The top row adds `7 8 9`. The right column adds rows 2 to 1: nothing. Without the check, the bottom row would add row 1 again, columns 2 down to 1, that is `8 + 7`, and the total would be 39. With `top < bottom` false, we skip it. The left column loop starts at row `bottom - 1 = 0` and runs only while it is above `top = 1`: no rows, so the check `left < right` is true but harmless here. The total is 24.

Example 3 is the mirror: ring 2 has `left = right = 1`, `top = 1`, `bottom = 3`. The top row adds 5. The right column adds rows 2 to 3: `6 + 7`. The bottom row is skipped? No: `top < bottom` is true, so it runs from column `right - 1 = 0` down to `left = 1`: an empty range, nothing added. The left column would add rows 2 down to 2, that is 6 again, but `left < right` is false, so it is skipped. Total 18.

So for a single row, only the bottom-row check matters, and for a single column, only the left-column check matters. The checks cost nothing and make every ring shape safe.

**Why the loop condition `<=`?** The ring exists as long as it has at least 1 row and 1 column: `top <= bottom` and `left <= right`. With `<`, a single middle row or column (`top == bottom` or `left == right`) would never be visited, and its total would be missing from the output.

Now the tempting wrong turns.

The first is to **add 4 full lines**: the whole top row, the whole bottom row, the whole left column, the whole right column. It is the first picture most people draw: "a ring has 4 sides". On Example 1 it adds `14 + 16 + ...` with each of the 4 corners twice: `3`, `5`, `3` and `4` are counted again, and ring 1 comes out as 75 instead of 60. **But this gives the wrong answer!** The lesson: when 2 lines meet, decide which line owns the meeting cell, and let the other one start 1 step later.

The second wrong turn is to **drop the `if` checks**. The code is correct on Example 1, where every ring has 2 rows and 2 columns, and it passes every grid whose smaller side is even. Then a 3 by 5 grid prints 39 for the middle row. The bug hides until the grid has an odd smaller side.

The third wrong turn is to **keep the total in `int`**. On a 3 by 3 grid of `10^9`, ring 1 is `8 · 10^9`, which an `int` cannot hold. Java wraps it silently to a wrong number, and C++ gives undefined behaviour. A `long long` / `long` total fixes it; the cells themselves fit in `int`, but the sum does not.

The fourth wrong turn is the loop condition `while (top < bottom && left < right)`. It looks symmetric with the checks inside, but it skips the thin middle ring completely: Example 2 prints only `12`.

> **Note:** For any 4-boundary walk, test 4 shapes before trusting it: an even square, an odd square (1 cell in the middle), a wide grid with an odd number of rows (a middle row), and a tall grid with an odd number of columns (a middle column).

**C++: 4 boundaries, a `long long` total.**

```cpp
int top = 0, bottom = n - 1, left = 0, right = m - 1;
while (top <= bottom && left <= right) {
    long long s = 0;
    for (int j = left; j <= right; j++) s += a[top][j];
    for (int i = top + 1; i <= bottom; i++) s += a[i][right];
    if (top < bottom) {
        for (int j = right - 1; j >= left; j--) s += a[bottom][j];
    }
    if (left < right) {
        for (int i = bottom - 1; i > top; i--) s += a[i][left];
    }
    out += to_string(s) + "\n";
    top++, bottom--, left++, right--;
}
```

The loops walk the ring clockwise: right along the top, down the right, left along the bottom, up the left. For a sum the order does not matter, but writing it clockwise makes this the same loop you use for spiral order, and it keeps the corner rules easy to remember: each side starts 1 step after the previous one ended.

**Java: the same walk with a `long` total.**

```java
int top = 0, bottom = n - 1, left = 0, right = m - 1;
while (top <= bottom && left <= right) {
    long s = 0;
    for (int j = left; j <= right; j++) s += a[top][j];
    for (int i = top + 1; i <= bottom; i++) s += a[i][right];
    if (top < bottom) {
        for (int j = right - 1; j >= left; j--) s += a[bottom][j];
    }
    if (left < right) {
        for (int i = bottom - 1; i > top; i--) s += a[i][left];
    }
    out.append(s).append('\n');
    top++; bottom--; left++; right--;
}
```

The grid is a `long[][]`, so every addition is already 64-bit. With an `int[][]` grid and a `long s`, it is also correct, because `s += a[i][j]` widens each cell before adding.

## Writing The Solution

If the 4 sides and the 2 checks are clear, the code is short. Sanity checks first:

- Is the loop `while (top <= bottom && left <= right)`, with `<=`?
- Does the top row take both corners, and does each later side start 1 step after the previous one?
- Is the bottom row guarded by `top < bottom` and the left column by `left < right`?
- Is the total 64-bit?
- Do all 4 boundaries move after each ring?
- Is the number of printed lines `(min(n, m) + 1) / 2`?

[[code-tabs]]

All 5 programs walk the rings with 4 boundaries. C and JavaScript store the grid in 1 flat array. The Python reference first builds the columns once with `zip(*a)`, so that each side of a ring is 1 slice and 1 `sum`: `sum(a[top][left:right + 1])` for the top row, `sum(cols[right][top + 1:bottom + 1])` for the right column, and so on. Python integers never overflow, and JavaScript numbers are exact up to `2^53`, far above `2.4 · 10^12`.

## Testing / Reflection

Let's run the code on Example 1 and watch the total grow side by side.

[[visual:rings-dry-run]]

Ring 1 goes 14, 30, 46, 60. Ring 2 goes 13, 20, 37, and its left side adds nothing, because there is no tree between its 2 left corners. The boundaries then cross, and the loop stops.

**Time complexity:** O(n · m). Each cell is added exactly once, in the ring that owns it, and the loop control costs O(min(n, m)). For 2 · 10^5 cells that is 2 · 10^5 additions.

**Space complexity:** O(n · m) to hold the grid, plus O(1) for the walk. (The Python reference also keeps the columns, another O(n · m).)

Interesting observations:

- **Ring count is `(min(n, m) + 1) / 2`.** Only the smaller side matters.
- **Corners decide correctness.** Give each corner to exactly 1 side.
- **The thin middle ring is the classic trap,** and it appears only when the smaller side is odd.
- **The per-cell formula `min(i, j, n - 1 - i, m - 1 - j)` is a free checker** for every ring problem.
- **The sum of the ring totals equals the grid total.** A quick self-test after coding.

How we tested it:

- The per-cell formula checked every small test.
- Grids with border cells only (`edge` mode) make every corner large, so counting a corner twice changes the answer a lot.
- Grids with 3 rows and 1000 columns, and 1000 rows and 199 columns, have a long middle row or column, which catches missing `if` checks and the `<` loop.
- Grids where every yield is `10^9`, with 224 by 224 cells, make ring 1 about `8.9 · 10^11` and catch an `int` total.
- Single rows, single columns and 1 cell test the 1-ring case.
- Grids of 2 · 10^5 cells test speed.

Common mistakes:

- Adding 4 full sides, counting each corner twice.
- Forgetting `if (top < bottom)` or `if (left < right)`.
- Looping with `<` and missing the middle ring.
- An `int` total.
- Moving only 2 of the 4 boundaries after a ring.

Related problems in this chapter: `spiral-kth-cell` (the same clockwise walk, but stopping at the `k`-th cell), `rotate-layer-k-steps` (rotating each ring by `k` positions, which needs the ring's cells in order), and `zero-rows-cols-marking` (whole rows and columns again, this time for clearing).

Interview follow-ups:

- **What if you need each ring's cells in order, not just the sum?** Use exactly this walk and push cells into a list instead of adding them. That is spiral order, ring by ring.
- **What if there are many queries "total of ring `k`"?** Compute all ring totals once (O(n · m)) and answer each query in O(1). Or, without walking, use a 2D prefix sum: ring `k` is the rectangle of ring `k` minus the rectangle of ring `k + 1`.
- **How many cells does ring `k` have?** With `h = n - 2(k - 1)` rows and `w = m - 2(k - 1)` columns left, it is `2h + 2w - 4` when both are at least 2, and `h · w` when one of them is 1.
- **What if you must rotate every ring by 1 step clockwise?** Walk each ring, save the first cell, shift the others along the walk, and put the saved cell at the end. That is the next level of this same loop.
- **What about the diagonals instead of rings?** Cells on the same diagonal share `i - j`; cells on the same anti-diagonal share `i + j`. That is another way to group a grid, seen in the lesson.

**Revision card:** 4 boundaries; `while top <= bottom and left <= right`; top row with both corners, right column from `top + 1`, bottom row only if `top < bottom`, left column only if `left < right`; shrink all 4; 64-bit total; `(min(n, m) + 1) / 2` rings.

**Every ring is 4 sides that share 4 corners: give each corner to 1 side, and check the thin middle ring before you trust the walk.**
