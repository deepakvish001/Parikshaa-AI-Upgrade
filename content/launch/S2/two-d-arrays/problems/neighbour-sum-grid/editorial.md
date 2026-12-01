## Problem

**We get a grid with `n` rows and `m` columns. We must return a new grid where each cell holds the sum of its up to 4 neighbours, not the cell itself, from a function `neighbourSums(g)`.**

```text
Input                Output
3 3                  -1 9 -3
2 -1 3               11 -2 4
0 4 -2               1 6 -1
5 1 -3
```

The centre gets `-1 + 1 + 0 + (-2) = -2`. Its own `4` is not added.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and `m`, then `n` lines of `m` profits. Line `r` is row `r`.
- The neighbours are the cells just **above, below, left and right**. A spot outside the map adds nothing.
- The cell **itself is not added**. Only its neighbours.
- Every sum must use the **original** profits. That is why the answer goes into a **second grid**.
- We **return the new grid**. The harness prints it, one row per line.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<vector<int>> neighbourSums(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> s(n, vector<int>(m, 0));
    // for every cell: add its neighbours from g, write into s
    return s;
}
```

The `const` in front of `g` is a promise: this function will only read the map. The compiler holds us to it, so we cannot change `g` by accident.

### Questions about the map

- Can the map be empty? **No**. There is at least 1 cell.
- How big can it be? **Up to 500 rows, 500 columns, and at most 5·10^4 cells.**
- Can it be a single row or a single column? **Yes**.

### Questions about the profits

- Can a profit be negative? **Yes**. A loss.
- How big is one profit? **From -10^6 to 10^6.**
- Do we need 64-bit sums? **No**. A sum has at most 4 values, so it lies between -4·10^6 and 4·10^6. A 32-bit `int` holds that easily.

> **Note:** Count how many values go into a sum before you pick the type. Here it is 4, not `n · m`, so `int` is safe.

### Questions about the output

- `n` lines of `m` numbers with single spaces. A 1 × 1 map has no neighbours, so it prints `0`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 3
2 -1 3        -1 9 -3
0 4 -2   ->   11 -2 4
5 1 -3        1 6 -1
```

**Why this example?** It has corners with 2 neighbours, edge cells with 3, a centre with 4, and negative values. Every kind of cell is here.

```text
2 2
1 2           5 5
3 4      ->   5 5
```

**Why this example?** Each cell gets `5`. But if we write the answers into `g` as we go, cell `(0, 1)` adds the new `5` on its left instead of the old `1`, and gets `9`. This example catches the in-place mistake.

```text
1 1
7        ->   0
```

**Why this example?** One cell has no neighbours, so the sum is empty and the answer is `0`, not `7`.

We will use the first example for our hand run. Nine cells are enough to see all three kinds of cells and small enough to check by eye.

Some observations:

- The 4 neighbours of `(r, c)` are `(r - 1, c)`, `(r + 1, c)`, `(r, c - 1)` and `(r, c + 1)`.
- Each neighbour must pass the bounds check `0 <= nr < n` and `0 <= nc < m`.
- Each cell's answer depends on `g` only, never on other answers. So the order in which we fill `s` does not matter, as long as we never write into `g`.

### Brute force

The most direct idea: for each cell, walk over **every** cell of the map and add the ones that are exactly one step away, that is, `abs(r - r2) + abs(c - c2) == 1`.

```python
for r in range(n):
    for c in range(m):
        total = 0
        for r2 in range(n):
            for c2 in range(m):
                if abs(r - r2) + abs(c - c2) == 1:
                    total += g[r2][c2]
        s[r][c] = total
```

This is correct. Notice that `abs(...) + abs(...) == 1` also leaves out the cell itself, because for the cell the sum is 0. But each of the `n · m` cells walks all `n · m` cells: with 5·10^4 cells that is 2.5·10^9 steps.

### Optimal

We go straight to the 4 neighbours with the **dr/dc pattern** from the lesson, and we write into a second grid.

```python
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]

def neighbour_sums(g):
    n = len(g)
    m = len(g[0])
    s = [[0] * m for _ in range(n)]
    for r in range(n):
        for c in range(m):
            total = 0
            for k in range(4):
                nr = r + dr[k]
                nc = c + dc[k]
                if nr < 0 or nr >= n or nc < 0 or nc >= m:
                    continue
                total += g[nr][nc]
            s[r][c] = total
    return s
```

In Python, `[[0] * m for _ in range(n)]` makes `n` separate rows. Writing `[[0] * m] * n` would make `n` names for the **same** row, and one write would change every row.

Let's run it by hand on the first example, starting from `(0, 0)`:

- `(0, 0)`: up and left are outside. Down is `0`, right is `-1`. `total = -1`.
- `(0, 1)`: down `4`, left `2`, right `3`. `total = 9`.
- `(0, 2)`: down `-2`, left `-1`. `total = -3`.
- `(1, 0)`: up `2`, down `5`, right `4`. `total = 11`.
- `(1, 1)`: up `-1`, down `1`, left `0`, right `-2`. `total = -2`.
- `(1, 2)`: up `3`, down `-3`, left `4`. `total = 4`.
- `(2, 0)`: up `0`, right `1`, so `1`. `(2, 1)`: up `4`, left `5`, right `-3`, so `6`. `(2, 2)`: up `-2`, left `1`, so `-1`.

The rows are `-1 9 -3`, `11 -2 4` and `1 6 -1`, which matches.

A wrong turn worth seeing: "Why make a second grid? Let's just write `g[r][c] = total`." On our example, `(0, 0)` becomes `-1`. Then `(0, 1)` adds its left neighbour, which is now `-1`, not `2`, and gets `6` instead of `9`. Every later cell reads a mix of old and new values. **Lesson: when every new value is built from the old values, keep the old grid untouched and write into a new one.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `total` start at 0 for every cell, and not at `g[r][c]`? Yes.
- Does the bounds check have all four parts? Yes.
- Do we read only from `g` and write only into `s`? Yes.
- Do we return `s`, not `g`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, cell by cell: the original row of `g` stays the same, and the new row of `s` fills up.

[[visual:neighbour-sum-dry-run]]

### What is the time complexity?

Each cell adds at most 4 neighbours, so the time complexity is `O(n · m)`. Reading and printing are also `O(n · m)`.

### What is the space complexity?

`O(n · m)` extra for the second grid `s`. That space is the price of reading only old values.

### Interesting observations

- A second grid turns a tricky order problem into no problem at all: any order of cells gives the same answer.
- The same idea appears in many grid simulations, such as "every second, each cell takes a value from its neighbours". They all use an old grid and a new grid.
- The sum of a cell and its neighbours is just our answer plus `g[r][c]`. Small changes in the statement move one line of code.

### Common mistakes

- Writing the sums into `g` itself, so later cells read sums instead of profits.
- Starting `total` at `g[r][c]`, which adds the cell itself.
- In Python, building the new grid with `[[0] * m] * n`, so all rows are one shared list.

### Edge cases our tests check

A 1 × 1 map, a single row, a single column, a map of zeros, a single non-zero cell, sums that cancel to 0, the biggest and the smallest sums `4000000` and `-4000000`, and maps with 5·10^4 cells.

### Interview follow-ups

- "Do it with no second grid." Store the old value of the row above and of the cell on the left in variables before you overwrite them, or keep just two rows: the old one and the new one.
- "Now replace each cell with the average of its neighbours." Count the neighbours inside the map as you add them, and divide at the end.

**Reflection links a new idea to an old one: the 4-neighbour loop is the same as before; what is new is where we write, and a second grid keeps old and new apart.**
