## Problem

**We get an `n × m` grid of heights. For each column we must print the row number (from 1) of its tallest student, the row nearest the front on a tie.**

```text
Input              Output
4 3                2 3 4
150 162 148
171 158 148
171 165 139
160 165 152
```

Column 1 holds `150, 171, 171, 160`. Rows 2 and 3 tie at 171, and row 2 is nearer the front, so the first answer is 2.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In a revision set the pattern is hidden in the words. "Rows and columns" says grid; "the tallest, and where" says max with its index; "for each column" says which loop goes outside.

Let's break the statement into its **key parts**:

- We get `n` **rows** of `m` heights. Row 1 is the **first line** of the grid.
- We answer **per column**, so the output has `m` numbers, not `n`. This is important.
- The answer is a **row number**, not a height.
- Rows are numbered **from 1**, boxes from 0.
- On a **tie**, the **smallest** row number wins.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read n and m, read the grid g[r][c]
    // for each column c:
    //     find the box row of the tallest in column c
    //     print it + 1
    return 0;
}
```

### Questions about the grid

- Can the grid have one row? **Yes**. Then every answer is 1.
- Can it have one column? **Yes**. Then there is one answer.
- How big? **`n · m ≤ 10^5`**, so `n` can be `10^5` with `m = 1`, or the other way round.

### Questions about the heights

- Range? **90 to 200.** An `int` is plenty, and we only compare.
- Can heights repeat in a column? **Yes**, often. The tie rule matters.

### Questions about the output

- One line, `m` numbers from 1 to `n`, single spaces.

## Coming Up With The Solution

Let's look at a few examples first.

```text
150 162 148
171 158 148
171 165 139
160 165 152      ->  2 3 4
```

**Why this example?** Every column tests something: a tie in the middle (column 1), a tie at the bottom (column 2), and a winner in the last row (column 3).

```text
140 140
140 139
141 140          ->  3 1
```

**Why this example?** The grid has 3 rows and 2 columns. Code that walks rows instead of columns prints 3 numbers, so the shape of the output gives the bug away.

```text
150
150
150              ->  1
```

**Why this example?** Every height is equal. Only the tie rule decides, and the answer must be the front row.

Some observations:

- A column is the boxes `g[0][c], g[1][c], ..., g[n - 1][c]`. Only the **first** index moves.
- This is the "max with its index" pattern, once per column.
- "First on a tie" means a later row must be **strictly** taller to take over.

### Brute force

Copy each column into its own list, find the largest height, then search the list for its first row:

```python
for c in range(m):
    col = [g[r][c] for r in range(n)]
    top = max(col)
    ans.append(str(col.index(top) + 1))
```

This is correct, and with `n · m ≤ 10^5` it is even fast enough. But it builds a copy of every column and walks it twice. We can do it in one walk, with no copy.

### Optimal

Put the column `c` in the **outer** loop. Inside, keep `best`, the box row of the tallest so far, starting at row 0. Walk `r = 1 .. n - 1`, and move `best` only when `g[r][c] > g[best][c]`. After the inner loop, the answer for this column is `best + 1`.

```python
for c in range(m):
    best = 0
    for r in range(1, n):
        if g[r][c] > g[best][c]:
            best = r
    ans.append(best + 1)
```

Let's run it by hand on the first sample, starting from column 0:

- Column 0: `best = 0` (150). Row 1: `171 > 150`, so `best = 1`. Row 2: `171 > 171`? No. Row 3: `160 > 171`? No. Answer `1 + 1 = 2`.
- Column 1: `best = 0` (162). Row 1: `158 > 162`? No. Row 2: `165 > 162`, so `best = 2`. Row 3: `165 > 165`? No. Answer 3.
- Column 2: `best = 0` (148). Row 1: `148 > 148`? No. Row 2: `139 > 148`? No. Row 3: `152 > 148`, so `best = 3`. Answer 4.

The line is `2 3 4`, the expected output.

A wrong turn worth seeing: we write the familiar loop with `r` outside and `c` inside, because that is how we read the grid. Then the code finds the tallest of each **row** and prints `2 1 1 2` for the first sample, four numbers for three columns. Another slip is `>=`: at row 2 of column 0, `171 >= 171` moves `best` to the back, and the line becomes `3 4 4`. **Lesson: the loop that the answer is "for each" of goes outside, and a strict `>` keeps the first.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `c` the outer loop, with `m` steps? Yes.
- Does `best` restart at 0 for **every** column? Yes, inside the outer loop.
- Is the comparison `g[r][c] > g[best][c]`, strict? Yes.
- Do we print `best + 1`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: `best` walks down each column and the answers fill up.

[[visual:tallest-column-dry-run]]

### What is the time complexity?

Every cell is compared once, so the time complexity is `O(n · m)`, the size of the input.

### What is the space complexity?

`O(n · m)` to hold the grid, and `O(m)` for the answers. The walk itself needs only `best`.

### Interesting observations

- Reading the grid goes row by row, but answering goes column by column. The two loops do not have to match.
- `best` stores a **row**, not a height. From the row we can always get the height back with `g[best][c]`.
- The C reference keeps the grid in one flat array, with cell `(r, c)` at `r * m + c`. Same walk, different address.

### Common mistakes

- Walking rows instead of columns.
- `>=` instead of `>`.
- Printing `best` without `+ 1`.
- Starting `best` once, outside the column loop.

### Edge cases our tests check

One cell, one row, one column of `10^5` rows, a row of `10^5` columns, every height equal, ties at the top, the middle and the bottom, and a grid where the last row wins every column.

### Interview follow-ups

- "Print the shortest instead." Flip the comparison to `<`.
- "The tallest of the whole grid, with its row and column." One double loop with two saved indexes.

**Reflection links a new idea to an old one: this is the max-with-index pattern from traversal, run down each column of a grid.**
