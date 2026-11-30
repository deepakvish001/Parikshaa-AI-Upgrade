## Problem

**We get a grid with `n` rows and `m` columns. We must return two new grids from two functions: `flipUpsideDown(g)`, with the rows in the opposite order, and `mirrorLeftRight(g)`, with every row reversed.**

```text
Input                Output
2 4                  3 9 4 6
7 1 8 2              7 1 8 2
3 9 4 6              2 8 1 7
                     6 4 9 3
```

The first two output lines are the design upside down. The last two are the original design in the mirror.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and `m`, then `n` lines of `m` colour numbers.
- **Upside down** moves **whole rows**. Row `n - 1` comes first, row `0` comes last, and the numbers inside each row keep their order.
- **Mirror** moves numbers **inside each row**. Each row is read from right to left, and the rows stay where they are.
- Both views are made from the **original** design. The mirror is not the mirror of the flipped grid.
- We **return new grids**. The harness prints the flip first, then the mirror.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<vector<int>> flipUpsideDown(const vector<vector<int>>& g) {
    vector<vector<int>> f;
    // add the rows of g, from the last to the first
    return f;
}

vector<vector<int>> mirrorLeftRight(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> mir(n, vector<int>(m));
    // fill every row of mir from the other end of the same row of g
    return mir;
}
```

We don't know the loops yet. But we know that each function reads `g`, never changes it, and returns a grid of the same size.

### Questions about the design

- Can the design be empty? **No**. There is at least 1 row and 1 column.
- How big can it be? **Up to 500 rows, 500 columns, and at most 5·10^4 cells.**
- Can it be a single row or a single column? **Yes**. Then one of the two views equals the input.

### Questions about the colour numbers

- How big is a colour number? **From 1 to 10^4.** We only move numbers, we never add them, so `int` is fine.
- Can numbers repeat? **Yes**. A row can even read the same both ways, and then its mirror equals the row.

> **Note:** Repeated values can hide bugs. If a row reads the same both ways, a broken mirror and a correct one print the same line. Good tests need rows with different values.

### Questions about the output

- `2 · n` lines of `m` numbers with single spaces: first the flip, then the mirror.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2 4
7 1 8 2       flip:   3 9 4 6 / 7 1 8 2
3 9 4 6       mirror: 2 8 1 7 / 6 4 9 3
```

**Why this example?** The rows are different and each row has 4 different values, so a wrong row order or a half-done mirror shows up at once.

```text
1 5
1 2 3 4 5     flip:   1 2 3 4 5
              mirror: 5 4 3 2 1
```

**Why this example?** With 1 row, the flip changes nothing. It shows clearly that the flip moves rows and the mirror moves columns.

```text
2 5
1 2 3 4 5     mirror: 5 4 3 2 1 / 10 9 8 7 6
6 7 8 9 10
```

**Why this example?** Five columns. A mirror that only swaps the first and the last column would print `5 2 3 4 1`. With 3 columns that mistake would hide, because swapping the ends is then a full mirror.

We will use the first example for our hand run.

Some observations:

- Flip: row `r` of the new grid is row `n - 1 - r` of `g`. The column index does not change.
- Mirror: cell `(r, c)` of the new grid is `g[r][m - 1 - c]`. The row index does not change.
- Check both ends of each formula: `r = 0` gives `n - 1`, and `r = n - 1` gives `0`; `c = 0` gives `m - 1`, and `c = m - 1` gives `0`.

### Brute force

The most direct idea uses the language's own reverse. In Python, `g[::-1]` is the list of rows from the last to the first, and `row[::-1]` is one row from right to left.

```python
flip = [row for row in g[::-1]]
mirror = [row[::-1] for row in g]
```

This is correct and short. But it hides which index moves, and the whole point of this problem is to see that. C has no such reverse, and in an interview you are often asked to write the loop yourself. So let's write the index formulas by hand.

### Optimal

For the flip we use the **reverse loop** from the arrays chapter, but over rows: `r` goes from `n - 1` down to `0`, and each row is copied whole. For the mirror, we fill every cell with the formula `g[r][m - 1 - c]`.

```python
def flip_upside_down(g):
    n = len(g)
    f = []
    for r in range(n - 1, -1, -1):
        f.append(list(g[r]))
    return f

def mirror_left_right(g):
    n = len(g)
    m = len(g[0])
    mir = [[0] * m for _ in range(n)]
    for r in range(n):
        for c in range(m):
            mir[r][c] = g[r][m - 1 - c]
    return mir
```

`list(g[r])` makes a copy of the row. Without it, the new grid would share its rows with `g`, and a later change to one would change the other.

Let's run it by hand on the first example, where `n = 2` and `m = 4`, starting with the flip:

- `r = 1`: copy `3 9 4 6`. It is row 0 of the new grid.
- `r = 0`: copy `7 1 8 2`. It is row 1 of the new grid.

Now the mirror, starting from cell `(0, 0)`:

- Row 0: `c = 0` takes `g[0][3] = 2`, `c = 1` takes `g[0][2] = 8`, `c = 2` takes `g[0][1] = 1`, `c = 3` takes `g[0][0] = 7`. So `2 8 1 7`.
- Row 1: `g[1][3] = 6`, `g[1][2] = 4`, `g[1][1] = 9`, `g[1][0] = 3`. So `6 4 9 3`.

The output matches. Notice that `c + (m - 1 - c)` is always `m - 1 = 3`, just like `i + j = n - 1` in the reverse loop of an array.

A wrong turn worth seeing: "upside down means reverse", so some people reverse **each row**. On our example the first part then prints `2 8 1 7` and `6 4 9 3`. That is the mirror, not the flip: the rows never changed places. **Lesson: before you reverse, ask what you are reversing. The list of rows and the numbers inside a row are two different arrays.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the flip loop start at `n - 1` and run while `r >= 0`? Yes.
- Does the flip copy each row whole, without changing its order? Yes.
- Does the mirror fill **every** column, from `0` to `m - 1`? Yes.
- Do both functions read the original `g`, not each other's result? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: first the flip takes whole rows from the bottom up, then the mirror fills each cell from the other end of its row.

[[visual:flip-rows-dry-run]]

### What is the time complexity?

The flip copies `n` rows of `m` numbers, and the mirror fills `n · m` cells, so the time complexity is `O(n · m)`. Printing is also `O(n · m)`.

### What is the space complexity?

`O(n · m)` extra for each new grid. The task asks us to return new grids, so we need that space.

### Interesting observations

- The flip is the reverse of an array whose boxes are rows. The mirror is the reverse of each row. One idea, used at two levels.
- Doing the mirror twice gives back the original. The same is true for the flip.
- The flip followed by the mirror turns the design by 180 degrees. The rotate problems later in this chapter build on exactly this.

### Common mistakes

- Reversing each row when the task asks for the rows in the opposite order.
- Swapping only the first and the last column, which is a full mirror only when `m <= 3`.
- Mirroring the flipped grid instead of the original one.
- Writing `g[r][m - c]`, which reads one box past the end when `c = 0`.

### Edge cases our tests check

A 1 × 1 design, a single row, a single column, rows that read the same both ways, rows of one repeated value, every value equal, 3 columns (where the ends-only swap hides), 5 or more columns, and designs with 5·10^4 cells.

### Interview follow-ups

- "Flip the grid in place, with no new grid." Swap row `r` with row `n - 1 - r`, but only for the first half of the rows.
- "Rotate the grid by 90 degrees." Write the new cell from an old one: in a clockwise turn, row `c` of the new grid holds column `c` of `g`, read from the bottom up.

**Reflection links a new idea to an old one: flipping and mirroring a grid are the array reverse we already know, done once on the list of rows and once inside every row.**
