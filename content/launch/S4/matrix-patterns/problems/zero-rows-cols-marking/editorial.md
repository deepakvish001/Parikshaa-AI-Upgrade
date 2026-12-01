## Problem

**Given an `n` by `m` chart of numbers, set to 0 every row and every column that holds a 0 in the given chart, and print the result. Only the original 0s count: a cell that becomes 0 does not spread further.**

```
Input:
5 6
3 1 0 2 5 7
9 4 6 5 3 2
4 3 8 9 6 1
0 8 9 7 1 6
2 6 4 0 8 5

Output:
0 0 0 0 0 0
0 4 0 0 3 2
0 3 0 0 6 1
0 0 0 0 0 0
0 0 0 0 0 0
```

The original 0s sit at row 1 column 3, row 4 column 1, and row 5 column 4. So rows 1, 4, 5 and columns 1, 3, 4 become 0. Rows 2 and 3 keep their numbers in the other columns: `4 . . 3 2` and `3 . . 6 1`.

## Understand The Problem

Let's not jump to code. First the shape of the input and output, then the one sentence in the statement that decides everything.

The input is `n`, `m`, then `n` lines of `m` numbers. The output is the same shape: `n` lines of `m` numbers. Nothing is counted or searched; we change cells and print the chart back.

The rule has 2 parts:

- **A 0 empties its whole row and its whole column.**
- **Only the 0s of the given chart count.** A cell that we set to 0 is not a new broken bench.

The second part is the trap. Read Example 1 again. Row 1 has a 0 in column 3, so all of row 1 becomes 0, including row 1 column 2. Should column 2 now be emptied too, because it holds a 0? **No.** That 0 was made by the rule, not given. Column 2 keeps `4 3` in rows 2 and 3.

So the final chart depends only on 2 facts: **which rows hold an original 0**, and **which columns hold an original 0**. A cell ends as 0 exactly when its row or its column is in those lists.

The shape of the solution, before we know it:

```
read chart -> find rows and columns with an original 0 -> set those rows and columns to 0 -> print
```

> **Note:** In "change the grid based on the grid" problems, always ask: does a change I make count as input for later steps? Here it does not, so all finding must happen before any changing, or the changes must be kept apart from the original values.

### Questions about the input

- How big is the chart? **At most 2 · 10^5 cells,** with `n` and `m` up to 1000 each.
- How big are the numbers? **From 0 to 10^9.** Only "is it 0?" matters; the other values are copied.
- Can there be no 0 at all? **Yes.** Then the chart is printed unchanged.
- Can a 0 be in row 1 or column 1? **Yes.** That is where the in-place method needs care.

### Questions about the output

- Is the answer unique? **Yes,** the rule fixes every cell.
- What if 2 zeros share a row? **The row is emptied once;** the result is the same.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the 5 by 6 chart above → rows 2 and 3 keep 3 numbers each, everything else is 0.

**Why this example?** It has a 0 in the first row, a 0 in the first column, and a 0 inside. The in-place method treats these 3 kinds differently, so all 3 must be in the first test we trace.

**Example 2:** `1 0 2 / 3 4 5 / 6 7 8` → `0 0 0 / 3 0 5 / 6 0 8`.

**Why this example?** The only 0 is in row 1. Column 1 has no original 0, so 3 and 6 must stay. A method that uses the single cell `a[0][0]` as the flag for both row 1 and column 1 wipes column 1 here.

**Example 3:** `0 1 2 / 3 4 5` → `0 0 0 / 0 4 5`.

**Why this example?** The 0 is the top-left cell itself, which is in row 1 and in column 1 at the same time. Both must be emptied.

Let's hand-run Example 2 from index 0 with the simple idea "note rows and columns, then clear". Inside the code, rows and columns are 0-based:

- Scan `(0, 0)`: 1. `(0, 1)`: 0, so note row 0 and column 1. `(0, 2)`: 2. Rows 1 and 2 have no 0.
- Noted rows: {0}. Noted columns: {1}.
- Clear: row 0 becomes `0 0 0`; column 1 becomes 0 in every row: `3 0 5`, `6 0 8`.

That matches. Now let's see what goes wrong without the "note first" step.

Observations:

- **The answer depends only on 2 yes/no lists:** one per row, one per column.
- **Finding and clearing must not mix.** A 0 written during the scan looks exactly like an original 0.
- **The 2 lists have `n + m` entries,** much smaller than the chart itself.
- **Row 0 and column 0 have exactly the sizes of those lists** (`m` cells and `n` cells). That is the idea behind the O(1) method.

### Brute force

The safe way keeps the facts outside the chart.

```
zero_row = [false] * n, zero_col = [false] * m
for each cell (i, j):
    if a[i][j] == 0: zero_row[i] = true, zero_col[j] = true
for each cell (i, j):
    if zero_row[i] or zero_col[j]: a[i][j] = 0
print a
```

This is correct, because the first loop reads only original values (nothing has changed yet), and the second loop only writes. It takes 2 passes over 2 · 10^5 cells, which is tiny. It uses `n + m` extra booleans. An even simpler version copies the whole chart and reads the copy while writing the original; that uses `n · m` extra memory and also passes. Our `brute.py` is the 2-list version.

So for this problem the brute force is not slow. The lesson is about memory and about doing it **in place**, which interviewers love to ask: "Now do it with O(1) extra space."

> **Note:** "Brute force" does not always mean "too slow". Here it means "uses extra memory". Both are correct and fast; the optimal one shows that the grid can be its own notebook.

### Optimal

Where can we keep `n + m` booleans without new memory? Inside the chart. **Column 0 has `n` cells, one per row, and row 0 has `m` cells, one per column.** Use them as the 2 lists:

- To say "row `i` must be cleared", set `a[i][0] = 0`.
- To say "column `j` must be cleared", set `a[0][j] = 0`.

Writing a 0 into a cell that will be cleared anyway loses nothing: row `i` becomes 0, so `a[i][0]` becomes 0 at the end in any case.

There is 1 catch. Row 0 and column 0 now hold marks, so their own 0s get mixed with marks. Does row 0 need clearing because of its own 0, or only because some column was marked? We cannot tell afterwards. So **before marking anything, save 2 booleans:**

```
row0 = does row 0 hold a 0?
col0 = does column 0 hold a 0?
```

Then the steps, in order:

1. Save `row0` and `col0`.
2. For every cell with `i ≥ 1` and `j ≥ 1`: if it is 0, set `a[i][0] = 0` and `a[0][j] = 0`.
3. For every row `i ≥ 1`: if `a[i][0] == 0`, set the whole row to 0.
4. For every column `j ≥ 1`: if `a[0][j] == 0`, set that column to 0 from row 1 down.
5. If `row0`, set row 0 to 0. If `col0`, set column 0 to 0.

Why must row 0 and column 0 be cleared last? Because steps 3 and 4 read the marks from them. If we cleared row 0 first (say `row0` is true), every `a[0][j]` would become 0, and step 4 would clear every column. Example 1 shows it: clearing row 1 early would wipe columns 2, 5 and 6 too, and rows 2 and 3 would lose `4 3 2` and `3 6 1`.

Let's walk Example 1 (0-based inside the code):

- Step 1: row 0 is `3 1 0 2 5 7`, it has a 0, so `row0 = 1`. Column 0 is `3 9 4 0 2`, it has a 0, so `col0 = 1`.
- Step 2: inside cells (`i, j ≥ 1`), the only 0 is at `(4, 3)`. Mark `a[4][0] = 0` (already 2, now 0) and `a[0][3] = 0` (was 2, now 0).
- Step 3: column 0 now reads `3 9 4 0 0`. Rows 3 and 4 have the mark, so both become all 0.
- Step 4: row 0 now reads `3 1 0 0 5 7`. Columns 2 and 3 have the mark, so they become 0 from row 1 down.
- Step 5: `row0 = 1`, so row 0 becomes 0. `col0 = 1`, so column 0 becomes 0.

Rows 1 and 2 are left with `0 4 0 0 3 2` and `0 3 0 0 6 1`. Same as expected.

Notice that `(0, 2)` and `(3, 0)`, the 0s in row 0 and column 0, were never "marked" in step 2. They did not need to be: `a[0][2]` is already 0, which is exactly the mark for column 2, and `a[3][0]` is already 0, the mark for row 3. An original 0 in the first row or column is its own mark. Only the saved booleans are new.

Now the tempting wrong turns.

The first is to **clear as soon as you see a 0**, in 1 scan. It feels efficient: why scan twice? Scan row 0 of Example 1: at `(0, 2)` we clear row 0 and column 2. Then we reach `(0, 3)`, which we just set to 0, and clear column 3. Then `(0, 4)`, then `(0, 5)`... **But this gives the wrong answer!** The new 0s count as originals, the clearing spreads, and here the whole chart ends as 0. The lesson: never write into the data you are still reading for decisions, unless you can tell new values from old ones.

The second wrong turn is to **use `a[0][0]` as the only flag** for both row 0 and column 0. It is the classic in-place bug. Every 0 in row 0 marks `a[0][0]` (as its row's mark), and every 0 in column 0 also marks `a[0][0]`. In Example 2 the 0 in row 0 sets `a[0][0] = 0`, and then the code clears both row 0 and column 0, wiping 3 and 6. The cell `a[0][0]` cannot carry 2 separate answers. That is why we keep 2 booleans.

The third wrong turn is to **clear only the rows**. It reads "the row and the column" too fast. On Example 2 it prints `0 0 0 / 3 4 5 / 6 7 8`, keeping the 4 and the 7 that sit below the 0.

> **Note:** When you reuse part of the input as storage, list what that part held before. Those old values need their own safe place (here 2 booleans), or they get lost under the marks.

**C++: in-place marking with 2 saved flags.**

```cpp
bool row0 = false, col0 = false;
for (int j = 0; j < m; j++)
    if (a[0][j] == 0) row0 = true;
for (int i = 0; i < n; i++)
    if (a[i][0] == 0) col0 = true;
for (int i = 1; i < n; i++)
    for (int j = 1; j < m; j++)
        if (a[i][j] == 0) {
            a[i][0] = 0;
            a[0][j] = 0;
        }
for (int i = 1; i < n; i++)
    if (a[i][0] == 0) {
        fill(a[i].begin(), a[i].end(), 0);
    }
for (int j = 1; j < m; j++)
    if (a[0][j] == 0) {
        for (int i = 1; i < n; i++) a[i][j] = 0;
    }
if (row0) {
    fill(a[0].begin(), a[0].end(), 0);
}
if (col0) {
    for (int i = 0; i < n; i++) a[i][0] = 0;
}
```

Clearing a whole row with `fill` sets `a[i][0]` too, but that cell is already 0 (it was the mark), so nothing is lost. The column loop starts at row 1, never touching the marks in row 0.

**Java: the same steps.**

```java
boolean row0 = false, col0 = false;
for (int j = 0; j < m; j++)
    if (a[0][j] == 0) row0 = true;
for (int i = 0; i < n; i++)
    if (a[i][0] == 0) col0 = true;
for (int i = 1; i < n; i++)
    for (int j = 1; j < m; j++)
        if (a[i][j] == 0) {
            a[i][0] = 0;
            a[0][j] = 0;
        }
for (int i = 1; i < n; i++)
    if (a[i][0] == 0) {
        Arrays.fill(a[i], 0);
    }
for (int j = 1; j < m; j++)
    if (a[0][j] == 0) {
        for (int i = 1; i < n; i++) a[i][j] = 0;
    }
if (row0) {
    Arrays.fill(a[0], 0);
}
if (col0) {
    for (int i = 0; i < n; i++) a[i][0] = 0;
}
```

`Arrays.fill(a[i], 0)` works on a `long[]` row because the literal 0 widens to `long`. Print the chart through 1 `StringBuilder`.

## Writing The Solution

If the 5 steps are clear, the code follows them line by line. Sanity checks first:

- Are `row0` and `col0` computed **before** any cell is changed?
- Does the marking loop start at `i = 1` and `j = 1`?
- Do the row and column clears read the marks, and skip row 0 / column 0 as targets of the column loop?
- Are row 0 and column 0 cleared **last**, each by its own boolean?
- Is the output `n` lines of `m` numbers, with single spaces?

[[code-tabs]]

All 5 programs follow the same 5 steps. C stores the chart in 1 flat array (cell `(i, j)` at `i * m + j`); the others use a list of rows. The Python reference replaces a cleared row with a fresh list `[0] * m`, which is the same as filling it. Printing 2 · 10^5 numbers goes through 1 joined string in every language.

## Testing / Reflection

Let's run the code on Example 1 and watch the marks appear in row 1 and column 1 of the chart, then get used, then get cleared.

[[visual:marking-dry-run]]

The flags are saved first (both are 1 here). The inside 0 marks row 5 and column 4. Rows 4 and 5 and columns 3 and 4 are cleared from the marks. Only then are row 1 and column 1 cleared, by the saved flags.

**Time complexity:** O(n · m). Each step is at most 1 pass over the chart. For 2 · 10^5 cells that is about 10^6 simple steps.

**Space complexity:** O(1) extra: 2 booleans and loop counters. The 2-list brute force uses O(n + m), the copy uses O(n · m).

Interesting observations:

- **Only 2 lists decide the answer,** not the positions of the 0s inside the rows.
- **A cell that will be cleared anyway is free storage.** That is why `a[i][0]` and `a[0][j]` can hold marks.
- **The first row and column are both data and notebook,** so their own story must be saved before marking.
- **An original 0 in row 0 or column 0 is already its own mark.**
- **Order matters:** mark everything, then clear the inside, then clear the notebook.

How we tested it:

- The brute force with 2 lists checked every small test.
- Charts with 0s on a slant (`(t, t + 1)`) catch clearing while scanning, which spreads over the whole chart.
- Charts whose only 0s are in row 1, or only in column 1, catch `a[0][0]` as the shared flag.
- A chart with 1 zero inside catches clearing only rows.
- Charts with no 0 and with every cell 0 test both ends.
- Charts with 2 · 10^5 cells test speed and output size.

Common mistakes:

- Clearing during the scan.
- Computing `row0` / `col0` after the marking step, when they are already polluted.
- Clearing row 0 or column 0 before the inside, which wipes all the marks into "clear everything".
- Using `a[0][0]` for 2 flags.
- Starting the marking loop at 0 and then forgetting that row 0 now holds marks of itself.

Related problems in this chapter: `sorted-grid-search-steps` (also treats a row or a column as one unit, but for searching), `life-step-in-place` (another in-place grid update, where new and old values must not mix), and `layer-sums-rings` (walking the borders of a grid layer by layer).

Interview follow-ups:

- **Can you do it with 1 boolean instead of 2?** Yes: let `a[0][0]` be the flag for row 0 and keep 1 boolean for column 0. Then clear the inside bottom-up and right-to-left, and handle `a[0][0]` and column 0 last. It saves 1 boolean and costs clarity.
- **What if the rule cascaded, so new 0s also spread?** Then any row or column that touches a 0 spreads to every other line it crosses; the answer is all 0 as soon as there is 1 zero and both `n` and `m` are at least 1. Thinking about the cascade shows why the "original only" rule matters.
- **What if the chart is huge and stored on disk, row by row?** Keep the 2 lists in memory (`n + m` booleans), read the file twice: once to fill the lists, once to write the result.
- **What if, instead of 0, a value `v` triggers the clearing?** Same method, but the marks must use a value that cannot be confused with data; with 0 the mark and the result are the same value, which is why it works so neatly here.
- **What if you must clear only the cells next to a 0 (its 4 neighbours)?** Then the marks no longer fit in 1 row and 1 column; use a separate boolean grid or a special value.

**Revision card:** save `row0`, `col0`; mark `a[i][0]`, `a[0][j]` for each inside 0; clear rows `i ≥ 1` and columns `j ≥ 1` from the marks; clear row 0 and column 0 last by their flags. O(n · m) time, O(1) extra space.

**First look, then touch: when the grid is its own notebook, save what the notebook pages held before you write on them.**
