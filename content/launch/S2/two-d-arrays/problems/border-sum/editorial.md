## Problem

**We get a grid with `n` rows and `m` columns. We must return the sum of the cells on its outer border, each cell counted once, from a function `borderSum(g)`.**

```text
Input                Output
3 4                  33
5 1 2 7
3 9 -4 6
8 0 2 -1
```

The top row gives `15`, the bottom row gives `9`, and the middle row gives only its two ends, `3` and `6`. The inner cells `9` and `-4` are not on the border.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and `m`, then `n` lines of `m` numbers.
- A cell `(r, c)` is **on the border** when `r == 0`, `r == n - 1`, `c == 0` or `c == m - 1`. This is the same test we saw in the lesson.
- **Each cell counts once.** A corner is on two sides at once, but it is one plot.
- The field can be **thin**: one row, or one column. Then every cell is on the border, and the "two sides" can be the same line.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long borderSum(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    long long total = 0;
    // add every border cell exactly once
    return total;
}
```

We return one number. The hard part is not the adding; it is making sure no cell is added twice and none is missed.

### Questions about the grid

- Can the grid be empty? **No**. There is at least 1 row and 1 column.
- How big can it be? **Up to 500 rows and 500 columns, and at most 10^5 cells.**
- Can `n` or `m` be 1? **Yes**. Our tests check both.

### Questions about the numbers

- Can a number be negative? **Yes**. A loss is negative, so the answer can be negative or 0.
- How big is one number? **From -10^6 to 10^6.**
- Do we need 64-bit? **It fits, but only just.** A 500 × 200 field has 1396 border cells, so the sum can reach 1.4·10^9, close to the `int` limit of about 2.1·10^9. We use `long long` to be safe.

### Questions about the output

- One number on one line. The harness prints it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 4
5 1 2 7
3 9 -4 6     ->  33
8 0 2 -1
```

**Why this example?** It has all three kinds of cells: corners, plain edge cells, and inner cells that must be left out.

```text
1 5
4 -2 7 0 3   ->  12
```

**Why this example?** There is one row. It is the top row and the bottom row at the same time. A program that adds "the top row" and then "the bottom row" adds it twice and prints `24`.

```text
4 1
1
2            ->  10
3
4
```

**Why this example?** There is one column. Its left end and its right end are the same cell, so each row must add it once, not twice.

We will use the first example for our hand run.

Some observations:

- The first and the last row are **entirely** on the border.
- A **middle row** (not the first, not the last) has only two border cells: `g[r][0]` and `g[r][m - 1]`.
- If we let the rows decide, the corners are handled for free: they belong to the first or the last row, and middle rows never touch them.

### Brute force

The most direct idea uses the lesson's test: visit every cell, and add it when it is on the border.

```python
for r in range(n):
    for c in range(m):
        if r == 0 or r == n - 1 or c == 0 or c == m - 1:
            total += g[r][c]
```

This is correct, and it even handles thin fields: each cell is tested once, so it is added at most once. But it visits every inner cell just to say "no". For a 300 × 300 field, that is 90000 tests for fewer than 1200 border cells. Let's touch only the border.

### Optimal

Walk the rows. The first and the last row add every cell. A middle row adds its left end, and its right end only if that is a different cell.

```python
def border_sum(g):
    n = len(g)
    m = len(g[0])
    total = 0
    for r in range(n):
        if r == 0 or r == n - 1:
            for c in range(m):
                total += g[r][c]
        else:
            total += g[r][0]
            if m > 1:
                total += g[r][m - 1]
    return total
```

When `n == 1`, row 0 is both "first" and "last", but the `if` runs once for it, so it is added once.

Let's run it by hand on the first example, where `n = 3` and `m = 4`, starting from row 0:

- `r = 0` is the first row: add `5`, `1`, `2`, `7`. `total = 15`.
- `r = 1` is a middle row: add the left end `3`, so `total = 18`, then the right end `6`, so `total = 24`.
- `r = 2` is the last row: add `8`, `0`, `2`, `-1`. `total = 33`.

The answer is `33`, which matches.

A wrong turn worth seeing: the first idea many people have is "a border has four sides, so add four lines": the whole top row, the whole bottom row, the whole left column and the whole right column. On our example that gives `15 + 9 + 16 + 12 = 52`, not `33`. The left column `5 + 3 + 8` and the right column `7 + 6 - 1` both include corners that the rows already added, so all four corners are counted twice: `52 - 5 - 7 - 8 + 1 = 33`. **Lesson: when two parts of a shape meet, decide who owns the meeting point. Here the rows own the corners.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a middle row add only `g[r][0]` and `g[r][m - 1]`? Yes.
- With one row, is that row added once? Yes, because the loop visits row 0 once.
- With one column, does a middle row add its only cell once? Yes, because of `if (m > 1)`.
- Is `total` a `long long`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: which rows count whole, and which add only their two ends.

[[visual:border-sum-dry-run]]

### What is the time complexity?

The first and the last row cost `m` steps each, and every middle row costs at most 2, so the time complexity is `O(n + m)`. Reading the grid still takes `O(n · m)`.

### What is the space complexity?

`O(1)` extra: one total and two loop variables.

### Interesting observations

- The number of border cells is `2 · m + 2 · (n - 2)` when `n ≥ 2` and `m ≥ 2`. When `n == 1` it is `m`, and when `m == 1` it is `n`.
- The brute force is often the safer one to write in a contest: its single test cannot count a cell twice.
- The same "who owns the corner" question comes up when you print the border, or walk a grid in a spiral.

### Common mistakes

- Adding four full sides, which counts each corner twice.
- Adding the top row and the bottom row when they are the same row.
- Adding both ends of a middle row when `m == 1`.
- Writing the border test as `r == n` or `c == m`, which no cell matches.

### Edge cases our tests check

A single cell, a single row, a single column, a 2 × 2 field of only corners, a field with two rows, a huge inner cell that must be skipped, values only on the corners, a border full of negatives, and fields where every value is `10^6` or `-10^6`.

### Interview follow-ups

- "Sum the second ring, one step inside the border." It is the border of the grid from row 1 to row `n - 2` and column 1 to column `m - 2`, with the same care for thin rings.
- "Print the border clockwise." Top row left to right, right column down, bottom row right to left, left column up, each corner once.

**Reflection links a new idea to an old one: a border is a few arrays glued together, and the only new skill is counting the glue points once.**
