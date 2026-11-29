## Problem

**We get a grid of `.` (safe) and `*` (balloon). We must return a new grid where every `.` is replaced by the number of `*` among its 4 neighbours, from a function `markCounts(g)`.**

```text
Input                Output
3 4                  1*20
.*..                 12*1
..*.                 *110
*...
```

The top-right square gets `0`: the balloon below-left of it touches it only at a corner, and corners do not count.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and `m`, then `n` strings of length `m`. **Each row is a string**, so `g[r][c]` is one character.
- Only **4 neighbours** count: up, down, left, right. A balloon that touches only at a corner is **not** counted.
- A spot **outside the grid** is not a neighbour. We must never read it.
- A `*` stays a `*`. Only `.` squares get a digit, from `0` to `4`.
- We **return a new grid** of the same size. The harness prints it, one row per line.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<string> markCounts(const vector<string>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<string> result = g;
    // for every '.': count the '*' among its 4 neighbours
    return result;
}
```

We start from a copy of `g`. Then every `*` is already right, and we only have to fill in the safe squares.

### Questions about the grid

- Can the grid be empty? **No**. There is at least 1 square.
- How big can it be? **Up to 500 rows, 500 columns, and at most 10^5 squares.**
- Can it be a single row or a single column? **Yes**. Then a square has at most 2 neighbours.

### Questions about the squares

- Which characters can appear? **Only `.` and `*`.**
- Can every square be a balloon? **Yes**. Then nothing changes.
- Can there be no balloon at all? **Yes**. Then every square becomes `0`.

> **Note:** A count from 0 to 4 is one digit, so we can write it as the character `'0' + count`. That trick only works because the count can never reach 10.

### Questions about the output

- `n` lines of exactly `m` characters each, no spaces. The harness prints the rows we return.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 4
.*..          1*20
..*.    ->    12*1
*...          *110
```

**Why this example?** It has squares on every edge, squares with 0, 1 and 2 balloons, and a balloon that touches a square only at a corner.

```text
3 3
*.*           *2*
...     ->    202
*.*           *2*
```

**Why this example?** The centre has a balloon on each of its 4 corners and none on its sides. The right answer is `0`. Counting 8 neighbours would give `4`.

```text
1 4
*..*    ->    *11*
```

**Why this example?** One row, and a safe square right next to the right edge. A bounds check that forgets the right side or the bottom reads outside the grid here.

We will use the first example for our hand run. It is small, and it shows every kind of square.

Some observations:

- The 4 neighbours of `(r, c)` are `(r - 1, c)`, `(r + 1, c)`, `(r, c - 1)` and `(r, c + 1)`.
- A neighbour `(nr, nc)` exists only when `0 <= nr < n` and `0 <= nc < m`. All **four** parts matter.
- Each safe square needs its own count, which starts again from 0.

### Brute force

The most direct idea: for each safe square, walk over **every** square of the grid and count the balloons that are exactly one step away, that is, `abs(r - r2) + abs(c - c2) == 1`.

```python
for r in range(n):
    for c in range(m):
        if g[r][c] == "*":
            continue
        mines = 0
        for r2 in range(n):
            for c2 in range(m):
                if abs(r - r2) + abs(c - c2) == 1 and g[r2][c2] == "*":
                    mines += 1
```

This is correct, and it can never step outside the grid. But each of the `n · m` squares walks all `n · m` squares again: 10^10 steps for the biggest grid.

### Optimal

We know exactly where the 4 neighbours are, so we visit only them. This is the **dr/dc pattern** from the lesson, with the bounds check.

```python
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]

def mark_counts(g):
    n = len(g)
    m = len(g[0])
    result = []
    for r in range(n):
        row = list(g[r])
        for c in range(m):
            if g[r][c] == "*":
                continue
            mines = 0
            for k in range(4):
                nr = r + dr[k]
                nc = c + dc[k]
                if nr < 0 or nr >= n or nc < 0 or nc >= m:
                    continue
                if g[nr][nc] == "*":
                    mines += 1
            row[c] = str(mines)
        result.append("".join(row))
    return result
```

A Python string cannot be changed in place, so we turn each row into a list, write the digits, and join it back. In C++ a `string` can be changed, so `result[r][c] = '0' + mines` is enough; in Java we copy each `char[]` row.

Let's run it by hand on the first example, starting from row 0:

- `(0, 0)`: up and left are outside. Down `(1, 0)` is `.`, right `(0, 1)` is `*`. `mines = 1`.
- `(0, 1)` is `*`: skip.
- `(0, 2)`: left `(0, 1)` is `*`, down `(1, 2)` is `*`, right is `.`. `mines = 2`.
- `(0, 3)`: down `(1, 3)` is `.`, left `(0, 2)` is `.`, right is outside. `mines = 0`. The `*` at `(1, 2)` is a corner, so it is not looked at.
- Row 1: `(1, 0)` sees the `*` below it, `1`. `(1, 1)` sees `*` above and `*` on its right, `2`. `(1, 3)` sees `*` on its left, `1`.
- Row 2: `(2, 1)` sees `*` on its left, `1`. `(2, 2)` sees `*` above, `1`. `(2, 3)` sees nothing, `0`.

The rows are `1*20`, `12*1` and `*110`, which matches.

A wrong turn worth seeing: after writing `nr < 0 || nc < 0`, it feels like the bounds check is done. It is only half done. On our example, square `(2, 1)` then looks down at row `3`, and there is no row `3`. Java stops with `ArrayIndexOutOfBoundsException`; C++ may print garbage or crash. **Lesson: a grid has four edges, so a bounds check has four parts. Say them out loud: top, bottom, left, right.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we skip `*` squares, so they stay `*`? Yes.
- Does `mines` start at 0 for every safe square? Yes, inside the cell loop.
- Does the bounds check have all four parts? Yes: `nr < 0`, `nr >= n`, `nc < 0`, `nc >= m`.
- Do we read from `g` and write into the copy? Yes, so our own digits never confuse the count.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, one safe square at a time: how many balloons it finds, and which digit goes into the new row.

[[visual:safe-cells-dry-run]]

### What is the time complexity?

Each square looks at most at 4 neighbours, so the time complexity is `O(n · m)`. Reading and printing the grid is also `O(n · m)`.

### What is the space complexity?

`O(n · m)` for the new grid we return. The task asks for a whole new grid, so we need that space.

### Interesting observations

- Reading from `g` and writing into a copy keeps the two jobs apart. If we wrote digits into `g` itself, it would still work here, because a digit is never `*`, but that is luck, not design.
- A grid of characters needs no numbers to read: `g[r][c] == '*'` is the whole test.
- The answer for a square depends only on its 4 neighbours, so each square can be done on its own, in any order.

### Common mistakes

- Using all 8 squares around, corners included. The problem says 4.
- Checking only the top and left edges. The right and bottom edges are where Java throws.
- Writing the count as a number into a `char` (for example `result[r][c] = mines`), which stores a control character, not the digit. Use `'0' + mines`.

### Edge cases our tests check

A single square, a grid with no balloons, a grid of only balloons, a single row, a single column, balloons only on the corners of a square, a square with 4 balloons, chessboard patterns, and grids with 10^5 squares.

### Interview follow-ups

- "Now count all 8 squares around, like the real minesweeper game." Use 8 entries in `dr` and `dc`; the bounds check stays the same.
- "Print only how many safe squares have no balloon around them." Count the zeros instead of building a grid.

**Reflection links a new idea to an old one: the neighbour count is the same 4-direction loop as in the lesson, and a grid of characters is just a grid where each box holds a letter.**
