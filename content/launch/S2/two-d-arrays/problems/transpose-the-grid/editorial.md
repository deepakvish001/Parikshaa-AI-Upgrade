## Problem

**We get a grid with `n` rows and `m` columns. We must return a new grid with `m` rows and `n` columns, where row `c` is column `c` of the old grid, from a function `transpose(g)`.**

```text
Input                Output
2 3                  11 21
11 12 13             12 22
21 22 23             13 23
```

Column 0 of the old chart is `11, 21`, so it becomes the first line. Column 1 is `12, 22` and column 2 is `13, 23`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and `m`, then `n` lines of `m` numbers. The input comes **row by row**.
- We must return a **new grid**, and its shape is **`m × n`**, not `n × m`. The number of lines in the output is `m`.
- The cell in row `r`, column `c` of the old grid goes to **row `c`, column `r`** of the new one. The two indexes trade places.
- No number changes. We only move numbers to new places, so there is no sum and no overflow to worry about.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<vector<int>> transpose(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> t(m, vector<int>(n));
    // copy every cell of g into its new place in t
    return t;
}
```

The most important line is already written: `t` is made with **`m` rows of `n`**. Most bugs in this problem come from getting that line wrong.

### Questions about the grid

- Can the grid be empty? **No**. There is at least 1 row and 1 column.
- How big can it be? **Up to 500 rows and 500 columns, and at most 10^5 cells.**
- Is it always square? **No**. This is the whole difficulty, as we will see.

### Questions about the numbers

- What can a number be? **A roll number from 0 to 10^5, where 0 is an empty seat.**
- Do we change any number? **No**. Every number is printed once, in a new place.

### Questions about the output

- `m` lines of `n` numbers, single spaces, no space at the end. The harness prints the grid our function returns.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2 3
11 12 13     ->  11 21
21 22 23         12 22
                 13 23
```

**Why this example?** It is not square: 2 rows become 3 lines. The numbers tell us where they came from: `21` is row 2, seat 1, and it ends up in line 1, place 2.

```text
2 2
1 2          ->  1 3
3 4              2 4
```

**Why this example?** It is square, so the shape does not change. Only `2` and `3` trade places; the cells on the diagonal stay where they are.

```text
1 4
7 0 3 9      ->  7
                 0
                 3
                 9
```

**Why this example?** One row becomes one column. It shows that the number of output lines is `m`, and that an empty seat `0` is moved like any other number.

We will use the first example for our hand run, because its shape changes.

Some observations:

- `g[r][c]` goes to `t[c][r]`. Read it as "swap the two indexes".
- The cells where `r == c` stay in place. Every other cell moves.
- Doing it twice gives back the original grid.

### Brute force

The most direct idea follows the words of the statement: "line `c` is column `c`". For each column `c`, walk the whole grid and collect the cells whose column is `c`.

```python
for c in range(m):
    line = []
    for col, value in cells:
        if col == c:
            line.append(value)
    print(" ".join(line))
```

This is correct, because the cells are kept in row order. But each of the `m` columns walks all `n · m` cells, so it does `m · n · m` steps. For a 200 × 500 grid that is 2.5·10^7 checks. We know exactly where each cell goes, so let's send it there directly.

### Optimal

Make `t` with `m` rows and `n` columns. Walk every cell of `g` once and copy it to its new place.

```python
def transpose(g):
    n = len(g)
    m = len(g[0])
    t = [[0] * n for _ in range(m)]
    for r in range(n):
        for c in range(m):
            t[c][r] = g[r][c]
    return t
```

Let's run it by hand on the first example, where `n = 2` and `m = 3`, so `t` has 3 rows of 2, all 0 at the start:

- `r = 0`: `c = 0` puts `11` in `t[0][0]`. `c = 1` puts `12` in `t[1][0]`. `c = 2` puts `13` in `t[2][0]`.
- `r = 1`: `c = 0` puts `21` in `t[0][1]`. `c = 1` puts `22` in `t[1][1]`. `c = 2` puts `23` in `t[2][1]`.

Now `t` is `11 21 / 12 22 / 13 23`, which matches.

A wrong turn worth seeing: in a book you may see the transpose done "in place", by swapping `g[r][c]` with `g[c][r]` inside the same grid. That works for a square grid. On our 2 × 3 example, the swap for `r = 0, c = 2` asks for `g[2][0]`, but `g` has only rows 0 and 1. Python raises `IndexError` and Java throws `ArrayIndexOutOfBoundsException`. A grid of 2 rows of 3 simply has no room for 3 rows of 2. **Lesson: when the shape changes, the answer needs a new grid of the new shape.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `t` made with `m` rows and `n` columns? Yes.
- Does the inner line read `t[c][r] = g[r][c]`, with the indexes swapped on one side only? Yes.
- Does the loop over `r` go to `n` and the loop over `c` go to `m`, the sizes of `g`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: which cell of `g` is read, and where it lands in `t`.

[[visual:transpose-dry-run]]

### What is the time complexity?

Each of the `n · m` cells is copied once, so the time complexity is `O(n · m)`, the same as reading the grid.

### What is the space complexity?

`O(n · m)` extra for the new grid `t`. We cannot do better when `n ≠ m`, because the old grid has the wrong shape to hold the answer.

### Interesting observations

- The loops can also go the other way: `c` outside, `r` inside, writing `t[c][r] = g[r][c]`. Then `t` is filled one full row at a time, and you could even print each row of `t` as soon as it is done.
- A grid that equals its own transpose is called **symmetric**: `g[r][c] == g[c][r]` for every cell. It must be square.
- Transpose is the first step of turning a grid by 90 degrees, which comes later in this chapter.

### Common mistakes

- Making the answer `n × m` instead of `m × n`.
- Swapping inside `g`, which only works when `n == m`.
- Writing `t[r][c] = g[c][r]`: the indexes are swapped, but on the wrong side, and they leave the grid when `n ≠ m`.
- Testing only square grids, where all of these bugs stay hidden.

### Edge cases our tests check

A single seat, a single row, a single column, a square chart, a symmetric chart, a chart full of 0, the biggest roll numbers, and very wide and very tall charts.

### Interview follow-ups

- "Do it in place for a square grid." Swap `g[r][c]` with `g[c][r]` only for `c > r`, so each pair is swapped once.
- "Is the grid symmetric?" Compare `g[r][c]` with `g[c][r]` for every cell; no new grid is needed.

**Reflection links a new idea to an old one: a transpose is just a copy, like copying an array, except that the two indexes trade places on the way.**
