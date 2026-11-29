## Problem

**For each field we get a grid of `n` rows and `m` columns. We must print the sum of its corner cells, counting every cell once, even when the field is a single row, a single column or a single plot.**

```text
Input          Output
3              29
3 4            42
5 1 2 8        10
3 9 9 4
6 2 7 10
1 1
42
1 3
7 100 3
```

The 3 × 4 field has four corners, `5 + 8 + 6 + 10 = 29`. The 1 × 1 field has one plot, 42. The 1 × 3 field has only two corners, its ends: `7 + 3 = 10`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. "Rows", "columns" and "corners" point to a 2D array and careful indexes.

Let's break the statement into its **key parts**:

- We get `t` **fields**. Each is its own grid of `n` rows and `m` columns.
- The corners are the cells in the **first or last row** and the **first or last column**.
- Every plot counts **once**. A thin field has fewer than four corners.
- Values go up to `10^9`, and four of them make `4·10^9`, more than a 32-bit `int` holds.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each field: read n and m, read the n x m grid
    //     corner rows: {0} or {0, n - 1}; corner columns: {0} or {0, m - 1}
    //     add g[r][c] for every pair, in a long long
    //     print the total
    return 0;
}
```

### Questions about the input

- Can `n` or `m` be 1? **Yes**. That is the heart of the problem.
- Can a field be empty? **No**. Both are at least 1.
- Can a plot hold 0 or a negative number? **No**. Every value is 1 to `10^9`.

### Questions about the output

- One number per field. It can reach `4·10^9`, so it needs 64 bits.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2 3:  1 50 2
      3 50 4      ->  1 + 2 + 3 + 4 = 10
```

**Why this example?** It is the normal case: four different corners. The big middle cells are not corners, so they are left out.

```text
1 5:  4 9 9 9 6   ->  4 + 6 = 10
5 1:  4 9 9 9 6 (one per row)   ->  10
```

**Why this example?** A single row. The top-left and the bottom-left corner are the same plot, and so are the two right corners. Only two plots, each once.

```text
1 1:  7           ->  7
```

**Why this example?** All four corner names point at the one plot. It must be added once, not four times.

Some observations:

- The corner rows are `0` and `n - 1`. When `n = 1`, these are the **same** row, so the list of corner rows is just `[0]`.
- The same holds for columns with `m`.
- Every pair of one corner row and one corner column is one corner plot, and different pairs are different plots. So 1, 2 or 4 plots come out, with no repeats.

### Brute force

Walk every plot and ask: is it in a corner row **and** in a corner column?

```python
for r in range(n):
    for c in range(m):
        if (r == 0 or r == n - 1) and (c == 0 or c == m - 1):
            total += g[r][c]
```

This is correct, and since we must read every plot anyway, it is not even slow. Its weak spot is clarity: the test sits inside a double loop, and it hides *why* a thin grid works.

### Optimal

Build the two short lists, then add the pairs:

- `rows = [0]` if `n == 1`, else `[0, n - 1]`.
- `cols = [0]` if `m == 1`, else `[0, m - 1]`.
- For every `r` in `rows` and `c` in `cols`: `total += g[r][c]`.

Let's run it by hand on the first sample, starting from field 0:

- Field 0: `n = 3, m = 4`, so `rows = [0, 2]`, `cols = [0, 3]`.
- `(0, 0)`: 5, total 5. `(0, 3)`: 8, total 13.
- `(2, 0)`: 6, total 19. `(2, 3)`: 10, total 29.
- Field 1: `1 × 1`, so `rows = [0]`, `cols = [0]`. Only `(0, 0)`: 42.
- Field 2: `1 × 3`, so `rows = [0]`, `cols = [0, 2]`. `7 + 3 = 10`.

A wrong turn worth seeing: we write `g[0][0] + g[0][m - 1] + g[n - 1][0] + g[n - 1][m - 1]` and move on. On the 1 × 1 field that prints `42 · 4 = 168`, and on the 1 × 3 field it prints `7 + 3 + 7 + 3 = 20`. **Lesson: when a formula names cells by position, ask what happens when two of those positions are the same cell.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the last row `n - 1` and the last column `m - 1`, not `n` and `m`? Yes.
- Does `n == 1` give one corner row, and `m == 1` one corner column? Yes.
- Is the total a `long long` (`long` in Java)? Yes.
- Is every field read fully, even though we use only its corners? Yes, otherwise the next field starts in the wrong place.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each corner plot adds to the total, and each field ends with its answer.

[[visual:grid-corner-sums-dry-run]]

### What is the time complexity?

Reading the grid takes `O(n · m)`, and the answer itself takes at most 4 additions, so the time complexity is `O(n · m)` per field, `O(2·10^5)` in all.

### What is the space complexity?

`O(n · m)` to hold the grid. We could even skip storing it and add a value while reading, if its row and column are corners.

### Interesting observations

- "Four corners" is four **names**, not always four **cells**.
- Building the list of distinct rows and columns first removes every special case at once.
- When we must read all the input anyway, a simple loop is often already optimal.

### Common mistakes

- Always adding four cells.
- Using `g[n][m]` for the last cell.
- Adding in an `int`, which overflows at `4·10^9`.

### Edge cases our tests check

1 × 1 fields, single rows and single columns (including `1 × 200000` and `200000 × 1`), 2 × 1 and 1 × 2 fields, big values in the middle that must be skipped, and four corners of `10^9` each.

### Interview follow-ups

- "Sum the whole border, each cell once." Add the first and last rows, then the first and last columns without their end cells, again watching thin grids.
- "Answer many corner queries on sub-rectangles." The same idea with `r1, r2, c1, c2` in place of `0, n - 1, 0, m - 1`.

**Reflection links a new idea to an old one: this is the 2D grid indexing from the grids chapter, plus the old habit of testing the smallest inputs.**
