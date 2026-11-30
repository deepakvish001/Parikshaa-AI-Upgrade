## Problem

**We get an `n × m` grid. We must print every value once, in clockwise spiral order: along the top row, down the right column, back along the bottom row, up the left column, then the same for the next ring inside.**

```text
Input           Output
3 4             1 2 3 4 8 12 11 10 9 5 6 7
1 2 3 4
5 6 7 8
9 10 11 12
```

The outer ring gives `1 2 3 4`, then `8 12`, then `11 10 9`, then `5`. What is left is the middle row `6 7`, walked from left to right.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In a revision set the pattern is hidden in the words. "Rows and columns" says grid; "along the top, down the right side, back along the bottom" says four loops over parts of rows and columns; "then the next ring inside" says that something has to shrink after every side.

Let's break the statement into its **key parts**:

- We get a grid of `n` **rows** and `m` **columns**.
- The walk starts at the **top-left** cell, box `g[0][0]`.
- One ring is **four sides**: top row left to right, right column top to bottom, bottom row right to left, left column bottom to top.
- After a ring, the walk goes **one step inside** and repeats.
- Every cell is printed **exactly once**. This is important: no cell may be skipped, and no cell may be printed twice.
- The output is **one line** with `n · m` values.

We write the whole program ourselves, so let's write its shape first:

```cpp
vector<int> spiralOrder(const vector<vector<int>>& g, int n, int m) {
    // order = empty list
    // while some ring is left:
    //     walk its four sides, adding each value to order
    // return order
}

int main() {
    // read n, m and the grid
    // print spiralOrder(g, n, m) on one line
    return 0;
}
```

Right now we do not know how to describe "the ring that is left". But we know the input, the output, and the four sides of one ring.

### Questions about the grid

- Can `n` be 1? **Yes**. Then the whole grid is one row, and the walk is just that row.
- Can `m` be 1? **Yes**. Then the walk is one column, from top to bottom.
- Can the grid be one cell? **Yes**. Then we print that one value.
- Must it be square? **No**. `3 × 4`, `5 × 2` and `1 × 200000` are all allowed.
- How big? **`n · m ≤ 2·10^5`**, in any shape.

> **Note:** These questions look small, but they decide the code. "Can the grid be a single row?" turns out to be the question that most spiral programs get wrong.

Which data structure? The input is already a grid, so a 2D array `g[r][c]` is the natural choice: `g[r]` is row `r`, and a column is `g[0][c], g[1][c], ...`. For the answer we do not know a clever formula, so we simply collect the values in a growing list in the order we walk, and print the list at the end.

### Questions about the values

- Range? **0 to 99** cups. We never add them, so an `int` is plenty.
- Can values repeat? **Yes**. So we cannot spot a repeated cell by its value; the code must be right by itself.

### Questions about the output

- One line, `n · m` values, single spaces.
- A good sanity check: the walk must produce **exactly `n · m` values**. One more means a cell was walked twice; one less means a cell was missed.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 2 3 4
5 6 7 8
9 10 11 12      ->  1 2 3 4 8 12 11 10 9 5 6 7
```

**Why this example?** It is not square, and after the outer ring a single row `6 7` is left. A single row in the middle is where most mistakes happen.

```text
5 1 8
0 9 2
4 7 3           ->  5 1 8 2 3 7 4 0 9
```

**Why this example?** It is a `3 × 3` square, so the last ring is a single cell, the 9 in the centre. A loop that stops one ring too early never prints it.

```text
4 6 1 9         ->  4 6 1 9
```

**Why this example?** A grid of one row. The top row is the whole walk. If the code then walks "the bottom row" back to the left, it prints `1 6 4` again.

```text
2
5
8
3               ->  2 5 8 3
```

**Why this example?** A grid of one column, the mirror case. After the top cell and the right column, there is no left column left to walk.

Some observations:

- Each side of a ring is a **part of one row or one column**, so each side is a simple loop over one index.
- The ring is described by four numbers: the first and last row still unvisited, and the first and last column still unvisited. Let's call them `top`, `bottom`, `left` and `right`.
- After walking the top row, that row is done, so `top` moves down by 1. After the right column, `right` moves left by 1. The same for `bottom` and `left`. **The bounds close in, one side at a time.**
- The walk is over when the bounds cross: `top > bottom` or `left > right`.

### Brute force

Let's walk the grid the way Raju does: cell by cell. Keep a direction (right, down, left, up), and a `seen` grid that marks every visited cell. Move one step at a time. When the next cell is outside the grid or already seen, turn right and take the step in the new direction.

```python
dr = [0, 1, 0, -1]
dc = [1, 0, -1, 0]
r, c, d = 0, 0, 0
for _ in range(n * m):
    order.append(g[r][c])
    seen[r][c] = True
    nr, nc = r + dr[d], c + dc[d]
    if not (0 <= nr < n and 0 <= nc < m) or seen[nr][nc]:
        d = (d + 1) % 4
        nr, nc = r + dr[d], c + dc[d]
    r, c = nr, nc
```

This uses the `dr` and `dc` arrays from the grid lessons, with a bounds check before every read. It is correct, and it is `O(n · m)`. But it needs a second grid of `n · m` flags, and the turning rule is easy to get subtly wrong (what if, after turning, the next cell is also blocked? Here it never is, but we had to think about it). There is a cleaner way to describe the same walk.

### Optimal

Use the four bounds directly. Start with `top = 0`, `bottom = n - 1`, `left = 0`, `right = m - 1`. While `top <= bottom` and `left <= right`, walk one ring:

1. The top row, `c` from `left` to `right`. Then `top += 1`.
2. The right column, `r` from `top` to `bottom`. Then `right -= 1`.
3. **If `top <= bottom`**, the bottom row, `c` from `right` down to `left`. Then `bottom -= 1`.
4. **If `left <= right`**, the left column, `r` from `bottom` up to `top`. Then `left += 1`.

```python
top, bottom, left, right = 0, n - 1, 0, m - 1
while top <= bottom and left <= right:
    for c in range(left, right + 1):
        order.append(g[top][c])
    top += 1
    for r in range(top, bottom + 1):
        order.append(g[r][right])
    right -= 1
    if top <= bottom:
        for c in range(right, left - 1, -1):
            order.append(g[bottom][c])
        bottom -= 1
    if left <= right:
        for r in range(bottom, top - 1, -1):
            order.append(g[r][left])
        left += 1
```

Why the two `if` checks? Steps 1 and 2 can change `top` and `right`. When the ring is a **single row**, step 1 walks it and `top` moves past `bottom`: there is no bottom row left, and walking "the bottom row" would walk the same row again, backwards. When the ring is a **single column**, step 2 walks it and `right` moves past `left`: there is no left column left. The checks ask, right before each of the last two sides, "is there still a row (or a column) here?"

Notice also how the corners work. Step 1 takes both top corners. Step 2 starts at the new `top`, so it skips the top-right corner, which step 1 already took. Step 3 starts at the new `right`, so it skips the bottom-right corner. Step 4 starts at the new `bottom` and stops at `top`, so it skips both left corners. **Every side starts one cell after the previous side ended.**

Let's run it by hand on the first sample, starting from index 0. At the start `top = 0`, `bottom = 2`, `left = 0`, `right = 3`.

Ring 1:

- Top row 0, `c = 0 .. 3`: `1 2 3 4`. Now `top = 1`.
- Right column 3, `r = 1 .. 2`: `8 12`. Now `right = 2`.
- `top = 1 <= bottom = 2`, so the bottom row 2, `c = 2 .. 0`: `11 10 9`. Now `bottom = 1`.
- `left = 0 <= right = 2`, so the left column 0, `r = 1 .. 1`: `5`. Now `left = 1`.

Ring 2 (`top = 1`, `bottom = 1`, `left = 1`, `right = 2`, so the loop goes on):

- Top row 1, `c = 1 .. 2`: `6 7`. Now `top = 2`.
- Right column 2, `r = 2 .. 1`: nothing, the range is empty. Now `right = 1`.
- `top = 2 <= bottom = 1`? **No**, so the bottom row is skipped.
- `left = 1 <= right = 1`, so the left column 1, `r = 1` down to `2`: nothing, the range is empty. Now `left = 2`.

Now `top = 2 > bottom = 1`, so the loop ends. The order is `1 2 3 4 8 12 11 10 9 5 6 7`: 12 values for 12 cells, the expected output.

Let's also run the one-row grid `4 6 1 9`, where `top = 0`, `bottom = 0`, `left = 0`, `right = 3`:

- Top row 0: `4 6 1 9`. Now `top = 1`.
- Right column 3, `r = 1 .. 0`: nothing. Now `right = 2`.
- `top = 1 <= bottom = 0`? No. Skip.
- `left = 0 <= right = 2`, so the left column, `r = 0` down to `1`: nothing. Now `left = 1`.

The loop ends with exactly 4 values.

And the one-column grid `2 5 8 3`, where `top = 0`, `bottom = 3`, `left = 0`, `right = 0`:

- Top row 0, `c = 0 .. 0`: `2`. Now `top = 1`.
- Right column 0, `r = 1 .. 3`: `5 8 3`. Now `right = -1`.
- `top = 1 <= bottom = 3`, so the bottom row 3, `c = -1` down to `0`: nothing, the range is empty. Now `bottom = 2`.
- `left = 0 <= right = -1`? No. Skip the left column.

The loop ends, because `left > right`, with exactly 4 values. Here the first check passed but did no harm, and the second check is the one that saved us: without it, the left column would print `8 5` a second time.

Let's recap what we found:

1. A ring is four sides, and each side is a loop over one index.
2. Four bounds describe the part that is left, and each side closes one bound.
3. The last two sides need a check, because the first two can use up the last row or column.
4. The total must be `n · m` values, which makes a quick self-test.

Now the wrong turns, because each one teaches something.

**Wrong turn 1: no checks before the last two sides.** The four loops look so regular that we write them without the `if`s. On the first sample, ring 2 then walks the bottom row `bottom = 1` from `c = 1` down to `c = 1` and prints the 6 again: `... 5 6 7 6`, 13 values for 12 cells. On the one-row grid it prints `4 6 1 9 1 6 4`. The bug shows up only when the last ring is a single row or column, which is why it is so easy to miss with square examples. **Lesson: after a side moves a bound, check that the next side still exists.**

**Wrong turn 2: `while top < bottom and left < right`.** It looks tidy, but it stops one ring too early when the last ring is one row, one column or one cell. On the `3 × 3` example the centre 9 is never printed; on the first sample `6 7` is lost. **Lesson: a ring with `top == bottom` is still a real row.**

**Wrong turn 3: walking only the outer ring.** Without the `while` loop, the code prints the border of the grid and stops. Every example above with more than two rows and more than two columns catches it.

A good habit for this problem: after writing the code, count the values it prints and compare with `n · m`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do the bounds start at `0`, `n - 1`, `0`, `m - 1`? Yes.
- Is the loop condition `top <= bottom && left <= right`, with `<=`? Yes.
- Does each side move its bound right after it is walked? Yes: `top++`, `right--`, `bottom--`, `left++`.
- Are the bottom row and the left column guarded by `top <= bottom` and `left <= right`? Yes.
- Do the reverse loops count down: `c` from `right` to `left`, `r` from `bottom` to `top`? Yes.
- Does the output have exactly `n · m` values? Yes; in Java we even make the result array exactly that long.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: after each side, one bound moves in and the order grows.

[[visual:spiral-walk-dry-run]]

### What is the time complexity?

Every cell is added to the order exactly once, and every pass of the `while` loop adds at least one cell. So the time complexity is `O(n · m)`, the size of the input.

### What is the space complexity?

`O(n · m)` for the grid and `O(n · m)` for the order we print. The walk itself needs only the four bounds. The brute force needed another `n · m` flags for `seen`.

### Interesting observations

- The four bounds are the same idea as the two pointers of a reverse, now with four ends that close in.
- The number of rings is `ceil(min(n, m) / 2)`. A `3 × 4` grid has 2 rings; a `1 × 200000` grid has just 1.
- The two `if` checks are only ever false on the **last** ring. Every earlier ring is a full rectangle with all four sides.
- The brute force and the optimal produce the same order. The brute force asks "where can I step next?" cell by cell; the optimal asks "which rows and columns are left?" side by side.

> **Note:** If you got this problem wrong the first time, that is useful. Write down the exact grid that broke your code, such as `1 × 4` or `3 × 3`, and test every grid problem you write later on it. A mistake you have named once is much easier to catch the next time.

### Common mistakes

- Missing the `if` before the bottom row or the left column, so a middle row or column is walked twice.
- `<` instead of `<=` in the `while`, so a middle row, column or cell is lost.
- Walking only the outer ring.
- Starting a side at the corner the previous side already took, so every corner is printed twice.
- Mixing up `g[r][c]` and `g[c][r]` on a grid that is not square, which reads outside the grid.

### Edge cases our tests check

One cell, one row and one column (2 to `2·10^5` cells), two rows, two columns, squares with an odd and an even side, grids with an odd number of rows (a middle row is left) and an odd number of columns (a middle column is left), a `447 × 447` grid, very long thin grids like `3 × 66666`, and values 0 and 99.

### Interview follow-ups

- "Walk counter-clockwise." Do the left column first, then the bottom row, then the right column, then the top row, with the same bounds and checks.
- "Fill an `n × n` grid with `1, 2, 3, ...` in spiral order." The same walk, but write `next++` into each cell instead of reading it.
- "Print only the `k`-th value of the walk." Skip whole sides by their lengths instead of walking them cell by cell.
- "Walk the spiral from the centre outwards." Collect the usual order and print it backwards: the last cell of the inward walk is the first cell of the outward one.

**Reflection links a new idea to an old one: the spiral is just four row and column walks from the grid lessons, with the two-pointer habit of closing the ends in, and one extra check whenever a side might not exist any more.**
