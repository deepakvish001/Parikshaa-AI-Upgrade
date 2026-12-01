## Problem

**Given an `n × n` square of colour codes, turn it a quarter turn to the left (90° anticlockwise) in place and print it.**

```
Input:
4
11 12 13 14
21 22 23 24
31 32 33 34
41 42 43 44

Output:
14 24 34 44
13 23 33 43
12 22 32 42
11 21 31 41
```

The codes are chosen so that each one tells you where it started: 23 sat in row 2, column 3. After the turn to the left, the old right column `14 24 34 44` is the new top row, and the old left column `11 21 31 41` is the new bottom row.

## Understand The Problem

Let's not jump to code. A "turn" is easy to say and easy to get backwards, so let's first pin down exactly where every tile goes.

Hold the design in front of you and turn it to the left, like turning a page counterclockwise:

- the **right edge** comes up to the **top**;
- the **top edge** goes to the **left**;
- the **left edge** goes down to the **bottom**;
- the **bottom edge** goes to the **right**.

Now follow the 4 corners of the sample:

- top-right `14` → top-left;
- top-left `11` → bottom-left;
- bottom-left `41` → bottom-right;
- bottom-right `44` → top-right.

Check it against the output: the top row starts with 14 and ends with 44, the bottom row starts with 11 and ends with 41. Good.

Now let's turn the corners into a formula, because code needs a formula, not a picture. We count rows and columns from 0 in code, so the corners are `(0, 0)`, `(0, n - 1)`, `(n - 1, 0)` and `(n - 1, n - 1)`. Take any tile at row `i`, column `j`. After the turn:

- its **new row** is how far it was from the **right edge**: `n - 1 - j`;
- its **new column** is how far it was from the **top**: `i`.

So the tile at `(i, j)` moves to **`(n - 1 - j, i)`**. Test it on `14`, which is at `(0, 3)` with `n = 4`: new position `(4 - 1 - 3, 0) = (0, 0)`, the top-left. Correct. On `11` at `(0, 0)`: `(3, 0)`, the bottom-left. Correct.

Read it the other way round, and you get the rule for printing: the tile that ends up at `(i, j)` came from `(j, n - 1 - i)`. So the new row `i` is the old column `n - 1 - i`, read from top to bottom. The new row 0 is the old last column. That is the sample again.

The details that decide the output:

- **The turn is to the left.** The turn to the right (clockwise) is a different answer. On the sample it would put `41 31 21 11` on top.
- **The grid is square,** so the turned grid has the same size, and it can be stored in the same array.
- **We print all `n` rows,** each with `n` codes.

The shape of the solution, before we know it:

```
read the grid -> move every tile (i, j) to (n - 1 - j, i), in place -> print the grid
```

> **Note:** For any grid move, follow 2 corners by hand before you write a formula. 2 corners are enough to tell a turn to the left from a turn to the right, and a flip from a turn.

### Questions about the input

- How big is the design? **`n` from 1 to 500,** so at most 250000 tiles.
- What are the codes? **Whole numbers from 0 to 99.** Codes can repeat; that does not matter for a turn.
- Is the grid always square? **Yes.** That is what makes the in-place turn possible.

### Questions about the output

- How much do we print? **`n` lines of `n` codes.** For `n = 500`, that is about 750 KB, so build the output in 1 string and print it once.
- Can there be more than 1 right answer? **No.** The turn is fixed.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's do a few cases by hand first.

**Example 1:** the 4 × 4 design with codes `11` to `44` → top row `14 24 34 44`.

**Why this example?** Every code shows its own row and column, so after any wrong move you can see at once where each tile went. It has an even `n`, so every tile moves; no tile stays in the middle.

**Example 2:** `n = 1`, the single tile `7` → `7`.

**Why this example?** It is the smallest case. Every loop must run 0 times or just leave the tile alone, and the program must still print it.

**Example 3:** `n = 3` with codes `1` to `9` → `3 6 9 / 2 5 8 / 1 4 7`.

**Why this example?** It has an odd `n`, so the centre tile `5` stays where it is. And it shows the difference from the turn to the right, which would print `7 4 1 / 8 5 2 / 9 6 3`. A program that turns the wrong way fails here.

Let's start from index 0 and build the answer of Example 3 from the formula. The new row `i` is the old column `n - 1 - i` read from top to bottom:

- new row 0 = old column 2 = `3 6 9`;
- new row 1 = old column 1 = `2 5 8`;
- new row 2 = old column 0 = `1 4 7`.

That matches the expected output.

Observations:

- **Every row of the answer is a column of the input.** So the turn is closely related to swapping rows with columns, the **transpose**.
- **But the order is reversed:** the new top row is the old **last** column, not the first.
- **The tile `(i, j)` goes to `(n - 1 - j, i)`.** 1 formula, 2 parts: the `i` and `j` trade places (that is the transpose), and one of them is flipped to `n - 1 - ...` (that is a reversal).

### Brute force

The safest way is a second grid. For every new position `(i, j)`, fetch the tile from where it came from:

```
for i = 0 to n - 1:
    for j = 0 to n - 1:
        b[i][j] = a[j][n - 1 - i]
print b
```

This is clearly correct: it is the formula itself. It is our `brute.py`.

How slow is it? It touches each of the `n^2` tiles once, so 250000 steps for `n = 500`. That is fast. Its cost is memory: a second grid of `n^2` codes, the "second sheet of paper" that Meenal does not have. In an interview, "rotate the image in place" means exactly this: no second grid, only O(1) extra memory.

### Optimal

We split the turn into 2 moves that are each easy to do in place.

**Move 1: transpose.** Swap `a[i][j]` with `a[j][i]`. After it, the tile from `(i, j)` sits at `(j, i)`: rows and columns have traded places. In place, this is a swap of 2 cells, and we must do each pair **once**. The pairs above the diagonal are the ones with `j > i`. So:

```
for i = 0 to n - 1:
    for j = i + 1 to n - 1:
        swap a[i][j] and a[j][i]
```

The diagonal cells `(i, i)` stay where they are; a tile swapped with itself does not move.

**Move 2: reverse every column.** After the transpose, the tile from `(i, j)` is at `(j, i)`. We want it at `(n - 1 - j, i)`. Same column `i`, but the row `j` must become `n - 1 - j`: that is the column read upside down. Reversing every column is the same as reversing the **order of the rows**: swap row 0 with row `n - 1`, row 1 with row `n - 2`, and so on, until the 2 ends meet.

```
top = 0, bot = n - 1
while top < bot:
    swap row top and row bot
    top = top + 1
    bot = bot - 1
```

In C++, `swap(a[top], a[bot])` on 2 `vector<int>` rows swaps their insides in O(1). In Java, an `int[][]` is an array of row references, so swapping `a[top]` and `a[bot]` swaps 2 pointers, also O(1). The tiles themselves do not move in memory.

Let's walk Example 1. After the transpose, row `i` holds the old column `i`:

```
11 21 31 41
12 22 32 42
13 23 33 43
14 24 34 44
```

Now reverse the order of the rows: swap rows 0 and 3, then rows 1 and 2.

```
14 24 34 44
13 23 33 43
12 22 32 42
11 21 31 41
```

That is the expected output.

**Why is it correct?** The transpose sends `(i, j)` to `(j, i)`. The column reversal sends any `(r, c)` to `(n - 1 - r, c)`. Done one after the other, `(i, j)` goes to `(j, i)` and then to `(n - 1 - j, i)`, which is exactly the turn to the left. Both moves are done in place with swaps, so the extra memory is O(1).

There is a second, equally good order: **first reverse every row, then transpose.** Reversing each row sends `(i, j)` to `(i, n - 1 - j)`, and the transpose then sends it to `(n - 1 - j, i)`. Same answer. Either works; just do not mix up which reversal goes with which order.

Now the tempting wrong turns.

The first is to **reverse each row after the transpose,** because that is what you may remember from turning a photo to the right. On Example 1 it prints `41 31 21 11` as the top row. **But this gives the wrong answer!** The transpose followed by reversing each row sends `(i, j)` to `(j, n - 1 - i)`: that is the turn to the **right**. The 2 turns use the same transpose and differ only in which way you reverse. The lesson: do not trust the memory of "transpose and reverse"; follow 1 corner. The top-right `14` must end up top-left for a turn to the left.

The second wrong turn is **stopping after the transpose,** because the transpose "already makes rows into columns". On Example 1 it prints `11 21 31 41` as the top row: the old first column, where we needed the old last column. The transpose is a mirror image across the diagonal, not a turn. On a design whose rows are palindromes, like `1 2 1 / 3 4 3 / 5 6 5`, the transpose happens to give the right answer, which is why such a bug can survive a lazy test.

The third wrong turn is the **double swap.** It is natural to write the transpose as 2 full loops:

```
for i = 0 to n - 1:
    for j = 0 to n - 1:
        swap a[i][j] and a[j][i]
```

It looks symmetric and complete. But the pair `(0, 1)` is swapped when `i = 0, j = 1`, and swapped back when `i = 1, j = 0`. Every pair is swapped twice, so the grid ends exactly where it started. Then the row reversal only flips the design upside down. On Example 1 the top row becomes `41 42 43 44`. The fix is `j` from `i + 1`: each pair once.

> **Note:** An in-place swap loop over pairs must visit each pair exactly once. For "swap (i, j) with (j, i)", that means `j > i`, the triangle above the diagonal. The same rule holds for reversing an array: stop when the 2 ends meet, or you reverse it back.

**C++: transpose, then swap whole rows.**

```cpp
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        swap(a[i][j], a[j][i]);
int top = 0, bot = n - 1;
while (top < bot) {
    swap(a[top], a[bot]);
    top++;
    bot--;
}
```

`a` is a `vector<vector<int>>`, so `swap(a[top], a[bot])` swaps 2 rows in O(1). The output is built in 1 string, because 250000 codes printed 1 at a time with `endl` would be slow.

**Java: the same, swapping row references.**

```java
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++) {
        int t = a[i][j]; a[i][j] = a[j][i]; a[j][i] = t;
    }
int top = 0, bot = n - 1;
while (top < bot) {
    int[] r = a[top]; a[top] = a[bot]; a[bot] = r;
    top++;
    bot--;
}
```

Java has no `swap` for array cells, so we use a temporary `t`. For the rows, `a[top]` is a reference to an `int[]`, and 3 assignments swap the references. The output goes into a `StringBuilder` and is printed once.

## Writing The Solution

If the 2 moves are clear, this part is short. Sanity checks first:

- Does the transpose loop start at `j = i + 1`?
- After the transpose, do we reverse the **columns** (swap whole rows), not each row?
- Does the row swap loop stop when `top` meets `bot`, so the middle row of an odd `n` is left alone?
- On the sample, does the top-right `14` end up top-left?
- Is the output printed once, from 1 big string?

[[code-tabs]]

All 5 programs do the transpose with `j > i`, then reverse the order of the rows. The C version swaps the rows cell by cell, because its grid is a fixed 2D array; the result is the same. The JavaScript version uses `a.reverse()`, which reverses the array of rows in place, exactly the column reversal.

## Testing / Reflection

Let's run the code on Example 1 and watch the 6 transpose swaps and the 2 row swaps.

[[visual:rotate-left-dry-run]]

The transpose touches only the 6 pairs above the diagonal: `(0, 1)`, `(0, 2)`, `(0, 3)`, `(1, 2)`, `(1, 3)` and `(2, 3)`. After it, row 0 reads `11 21 31 41`. Then the 2 row swaps put `14 24 34 44` on top.

**Time complexity:** O(n^2). The transpose does `n · (n - 1) / 2` swaps, and the row reversal does `n / 2` row swaps, each O(1) in C++ and Java. For `n = 500` that is about 125000 swaps. Reading and printing the `n^2` codes costs O(n^2) too.

**Space complexity:** O(1) extra. The grid itself is the input; the turn uses only a few variables. The brute force needs a second grid of `n^2` codes.

Interesting observations:

- **A quarter turn = a transpose + a reversal.** Which reversal decides the direction: columns for the left, rows for the right.
- **The formula is the referee.** `(i, j) → (n - 1 - j, i)` for the left, `(i, j) → (j, n - 1 - i)` for the right.
- **In-place pair swaps visit each pair once.** `j > i` for the transpose, `top < bot` for the reversal.
- **Some designs hide bugs.** A symmetric design hides a missing transpose; a design with palindrome rows hides a missing reversal. Random tests catch both.
- **Reversing the columns is reversing the row order,** which is O(1) per row when rows are separate arrays.

How we tested it:

- The brute force with a second grid checked every small test.
- The sample with codes `11` to `44` and every test with distinct codes catch a turn to the right.
- Designs where every row is a palindrome are passed by the transpose alone; the other tests catch it.
- Symmetric designs are passed by the double swap; the other tests catch it.
- Odd `n` checks that the middle row and column stay in the middle.
- `n = 500` with 2-digit codes gives the largest output, about 750 KB.

Common mistakes:

- Reversing each row instead of each column (turns to the right).
- Only transposing.
- Transposing with `j` from 0, which swaps every pair twice.
- Reversing with `top <= bot`, which is harmless here, or with a loop to `n` instead of `n / 2`, which reverses everything back.
- Printing `n^2` codes one by one with `endl` or `System.out.println`, which is slow.

Related problems in this chapter: `spiral-kth-cell` (the 4 boundaries), `rotation-match-check` (is one design a turn of another?), `rotate-layer-k-steps` (turn only the rings, by single steps) and `zigzag-diagonal-print` (another way of walking a grid by its diagonals).

Interview follow-ups:

- **How do you turn it to the right?** Transpose, then reverse each row. Or reverse the row order first, then transpose.
- **How do you turn it by 180°?** Reverse the order of the rows and reverse each row. No transpose is needed. Tile `(i, j)` goes to `(n - 1 - i, n - 1 - j)`.
- **Can you turn it in 1 pass instead of 2?** Yes: rotate 4 tiles at a time, ring by ring. For each ring and each position on its top side, move 4 tiles in a cycle with 1 temporary. It does the same number of moves, but the indices are harder to get right.
- **What if the grid is not square?** Then the turned grid is `m × n`, a different shape, and it cannot live in the same `n × m` array. You need a new grid, `b[i][j] = a[j][m - 1 - i]`.
- **What if you are asked for the turn by `k` quarter turns?** Only `k % 4` matters: 0, 1, 2 or 3 quarter turns.

**Revision card:** turn to the left = transpose (`j > i`) + reverse every column (swap row `top` with row `bot`); turn to the right = transpose + reverse every row; tile `(i, j)` goes to `(n - 1 - j, i)`; check with the top-right corner.

**Every quarter turn is a mirror and a flip: transpose once, choose the reversal that matches the direction, and let 1 corner tell you if you got it right.**
