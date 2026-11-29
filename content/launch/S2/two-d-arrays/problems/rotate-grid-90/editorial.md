## Problem

**We get an `n × m` grid. Print it turned 90 degrees clockwise: a new grid with `m` rows and `n` columns.**

```text
Input          Output
2 3            4 1
1 2 3          5 2
4 5 6          6 3
```

The grid has 2 rows and 3 columns, so the answer has 3 rows and 2 columns. New row 0 is old column 0 read from the bottom up: `4`, then `1`. New row 1 is `5`, `2`, and new row 2 is `6`, `3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. A rotation is easy to picture and easy to get wrong in code. Most mistakes here are not about loops at all: they are about turning the wrong way, or about forgetting that the shape changes.

> **Note:** In an interview, ask your questions before you write code. For a rotation, ask three things: which direction, by how much, and is the grid square? The answers change the code.

Let's break the statement into its **key parts**:

- The input is an `n × m` grid. It does **not** have to be square.
- We turn it **90 degrees clockwise**, to the right. Not to the left.
- The answer has **`m` rows and `n` columns**. This is important: the shape changes. A wide photo becomes a tall one.
- We return a **new grid**. We do not need to change `g` in place.
- We print the new grid row by row, numbers separated by single spaces.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<vector<int>> rotateClockwise(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> res(m, vector<int>(n));   // m rows, n columns
    // fill res
    return res;
}
```

We don't know how to fill `res` yet. But we already wrote the most important line: `res` has `m` rows of `n` numbers. Getting this line right avoids a whole class of bugs.

### Questions about the grid

- Can the grid be a single cell? **Yes**. It stays the same.
- Can it be a single row or a single column? **Yes**. A row of `m` becomes a column of `m`, and a column of `n` becomes a row of `n`.
- How big can it be? **At most `10^5` cells**, with `n` and `m` each up to `500`.
- What values? **`0` to `255`**. The values never change; only their positions do.

### Questions about the output

- How many lines? **`m`**, one per new row.
- How many numbers per line? **`n`**.
- Can we print while we compute? Yes, but returning a new grid and printing it later keeps the function clean and testable.

> **Note:** "The values never change, only their positions" is the key to this problem. We do not compute anything. We only answer one question for every new cell: **which old cell does it come from?**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 2 3
4 5 6          ->  4 1
                   5 2
                   6 3
```

**Why this example?** It is the smallest grid that is not square, so it shows the change of shape. All six numbers are different, so we can see exactly where each one goes.

```text
10 20 30
40 50 60
70 80 90       ->  70 40 10
                   80 50 20
                   90 60 30
```

**Why this example?** A square grid, so the shape stays the same. It shows the corners moving around: `70` from the bottom-left goes to the top-left, `10` goes to the top-right. And the centre `50` stays still.

```text
1
2
3
4              ->  4 3 2 1
```

**Why this example?** A single column. When we turn it to the right, the bottom cell ends up on the left. It catches a code that only swaps rows and columns, which would print `1 2 3 4`.

```text
1 2 3 4        ->  1
                   2
                   3
                   4
```

**Why this example?** A single row. The top-left `1` goes to the top-right of the new grid, which for one column is just the top. Here a plain swap of rows and columns gives the right answer **by luck**, so this example alone cannot catch that mistake. Good to know which examples are weak.

We will use the first example for our hand runs. It is small, not square, and every value is different.

Some observations:

- Every old cell goes to exactly one new cell. Nothing is lost and nothing is added.
- Look at the first example again: new row 0 is `4 1`. That is old **column 0** (`1`, `4`), read **from the bottom up**. New row 1 is `5 2`: old column 1 from the bottom up. So **new row `i` is old column `i`, read upwards**.
- Old column `i` has `n` cells, so each new row has `n` numbers. And there are `m` old columns, so there are `m` new rows. This agrees with the new shape `m × n`.
- We must touch every cell at least once to write it, so we cannot do better than `O(n · m)`.

### Brute force

A rotation is hard to picture in one step, so let's split it into two steps we already know from the lesson.

Step 1, **transpose**: rows become columns. Make `t` with `m` rows and `n` columns, and set `t[c][r] = g[r][c]`. On the first example:

```text
1 2 3          1 4
4 5 6    ->    2 5
               3 6
```

Step 2, **reverse every row** of `t`: `1 4` becomes `4 1`, and so on.

```text
1 4            4 1
2 5      ->    5 2
3 6            6 3
```

That is the answer. In code:

```python
t = [[0] * n for _ in range(m)]
for r in range(n):
    for c in range(m):
        t[c][r] = g[r][c]
for row in t:
    row.reverse()
```

Why does it work? The transpose puts old column `i` into new row `i`, but in the order **top to bottom**. We want it **bottom to top**, and reversing the row fixes exactly that.

This is correct, and it is `O(n · m)`. It is a fine solution, and it is easy to remember: **clockwise = transpose, then reverse each row.** Its only cost is that it walks the grid twice and needs one more pass to reverse.

A wrong turn worth seeing right here: if we stop after step 1, we have only a **transpose**. On the first example that prints `1 4 / 2 5 / 3 6`, which is a mirror across the diagonal, not a turn. On a single row it even looks right, which is how this bug survives a quick test. **Lesson: a transpose alone is not a rotation; it needs the second step.**

### Optimal

Can we write each new cell in one step? We need a formula: new cell `(i, j)` comes from which old cell?

From the observation, new row `i` is old column `i`. So the old **column** is `i`.

Which old **row**? New row `i` reads old column `i` from the bottom up. So its first number (`j = 0`) comes from the bottom row, `n - 1`. Its second number (`j = 1`) comes from row `n - 2`. In general, position `j` comes from row `n - 1 - j`.

Let's write it as an equation:

```text
res[i][j] = g[n - 1 - j][i]
```

Let's check it on one cell before we trust it. In the first example, `n = 2`. New cell `(0, 0)` should be `4`. The formula says `g[2 - 1 - 0][0] = g[1][0] = 4`. Correct. New cell `(2, 1)` should be `3`. The formula says `g[2 - 1 - 1][2] = g[0][2] = 3`. Correct.

Let's recap what we found:

1. The new grid has `m` rows and `n` columns.
2. New row `i` is old column `i`, read from the bottom up.
3. So `res[i][j] = g[n - 1 - j][i]`, for `i` from `0` to `m - 1` and `j` from `0` to `n - 1`.

In Python:

```python
def rotate_clockwise(g):
    n = len(g)
    m = len(g[0])
    res = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            res[i][j] = g[n - 1 - j][i]
    return res
```

Notice the loop limits: `i` walks the **new** rows, so it goes to `m`, and `j` walks the **new** columns, so it goes to `n`. The loops follow the new grid, and the formula reaches back into the old one.

Let's run it by hand on `1 2 3 / 4 5 6`, starting from `i = 0`. Here `n = 2`, `m = 3`.

- `i = 0`: `j = 0`: `res[0][0] = g[1][0] = 4`. `j = 1`: `res[0][1] = g[0][0] = 1`. New row 0 is `4 1`.
- `i = 1`: `j = 0`: `res[1][0] = g[1][1] = 5`. `j = 1`: `res[1][1] = g[0][1] = 2`. New row 1 is `5 2`.
- `i = 2`: `j = 0`: `res[2][0] = g[1][2] = 6`. `j = 1`: `res[2][1] = g[0][2] = 3`. New row 2 is `6 3`.

That is the expected output.

Let's also check the square example, because there the corners tell us at once if the direction is right. Here `n = 3`, `m = 3`.

- New cell `(0, 0)` is `g[2][0] = 70`. The old bottom-left became the new top-left. Good.
- New cell `(0, 2)` is `g[0][0] = 10`. The old top-left became the new top-right. Good.
- New cell `(2, 2)` is `g[0][2] = 30`. The old top-right became the new bottom-right. Good.
- New cell `(1, 1)` is `g[1][1] = 50`. The centre of a square with an odd size never moves.

Four quick checks, and each one is a different corner. If any of them had failed, we would know the formula was wrong before writing a single test.

There is a second way to see the same move, and it is worth knowing because some people find it easier. Instead of asking "where does new cell `(i, j)` come from?", ask "where does old cell `(r, c)` go?". Old column `c` becomes new row `c`. Old row `r` is read from the bottom, so the bottom row `n - 1` lands at position `0`, and row `r` lands at position `n - 1 - r`. So old cell `(r, c)` goes to new cell `(c, n - 1 - r)`. This is called **pushing** each old value to its new place, while our loop above is **pulling** each new value from its old place. Put `i = c` and `j = n - 1 - r` into the push rule, and you get back `r = n - 1 - j`, `c = i`: the same formula. Both are correct. Pick one, and keep all your loop limits in that one view.

Now let's look at the other wrong turns, because each of them looks reasonable.

**Wrong turn 2: turning the wrong way.** The formula `res[i][j] = g[j][m - 1 - i]` also makes an `m × n` grid, and it is a real rotation, but to the **left**. On the first example it gives `3 6 / 2 5 / 1 4`. Every number is there, the shape is right, and the answer is still wrong. **Lesson: after writing a formula, check one corner by hand. The top-left of a clockwise turn must be the old bottom-left.**

**Wrong turn 3: keeping the old shape.** It is easy to copy the line that made `g` and write `res` with `n` rows and `m` columns. On a square grid this is harmless, so square tests pass. On the first example, `res` has 2 rows, but the loop writes rows 0, 1 and 2. In Java this throws an exception, and in C++ it writes outside the array, which is undefined behaviour. **Lesson: when the output has a different shape, write its size first and test on a grid that is not square.**

**Wrong turn 4: `n - j` instead of `n - 1 - j`.** Counting from the bottom feels like "row `n`", so people write `g[n - j][i]`. For `j = 0` that reads row `n`, which does not exist: rows go from `0` to `n - 1`. In Python this is an `IndexError`, and in C++ it reads garbage. **Lesson: the last index of something with `n` boxes is `n - 1`, and "the `j`-th from the end" is `n - 1 - j`.**

> **Note:** All three wrong solutions pass at least one of our small examples. That is why good tests include a grid that is not square, a single row, a single column, and numbers that are all different.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `res` have `m` rows and `n` columns, not `n` and `m`? Yes.
- Does `i` go up to `m - 1` and `j` up to `n - 1`, matching the new grid? Yes.
- Is the formula `g[n - 1 - j][i]`? Yes, and we checked one corner by hand.
- Do we print `m` lines, each with `n` numbers and single spaces, with no space at the end? Yes.
- Do we leave `g` unchanged? Yes. We only read it.

[[code-tabs]]

Notice how short this part is. The real work was finding one formula and checking it.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each new cell and the old cell it comes from.

[[visual:rotate-grid-dry-run]]

### What is the time complexity?

Every new cell is written once, and there are `n · m` of them. So the time complexity is `O(n · m)`. The two-step brute force is also `O(n · m)`, with about twice the work.

### What is the space complexity?

The new grid takes `O(n · m)`. We need it anyway, because the answer is a new grid. Beyond that, `O(1)` extra. The brute force also uses one extra grid, `t`, which becomes the answer.

### Interesting observations

- We wrote the loops over the **new** grid and pulled each value from the old one. Looping over the old grid and pushing each value to `res[c][n - 1 - r]` works too. Both are fine; the important thing is to pick one view and keep it.
- A rotation is two simpler moves: a transpose and a row reverse. Breaking a hard move into known moves is a good habit.
- Turning to the left is a transpose followed by reversing the **columns** (or reversing each row first, then transposing). Turning twice to the right is the same as reversing the rows and then reversing each row.
- Four turns to the right give back the original grid. That is a nice self-check you can run on your own code: call your function four times on a random grid and compare the result with the start. It also catches the shape bug, because a wrong shape cannot survive four turns.

### Common mistakes

- Making the new grid `n × m` instead of `m × n`.
- Stopping after the transpose.
- Turning to the left with `g[j][m - 1 - i]`.
- Using `n - j` instead of `n - 1 - j`, which reads one row past the end.
- Testing only on square grids, which hides the shape bug.

### Edge cases our tests check

A single pixel, a single row, a single column, a 2 × 2 grid, a square grid equal to its transpose, grids where every pixel is the same, tall and wide photos, the values 0 and 255, and large grids of about 10^5 pixels in square, tall and wide shapes.

### Interview follow-ups

- "Rotate a square grid **in place**, with no new grid." Transpose in place by swapping `g[i][j]` and `g[j][i]` for `j > i` (like in `mirror-check`), then reverse each row in place.
- "Rotate by 180 degrees." New cell `(i, j)` is old cell `(n - 1 - i, m - 1 - j)`, and the shape stays `n × m`.
- "Rotate by `k` quarter turns." Only `k % 4` matters, because four turns give back the original.

**Reflection links a new idea to an old one: a rotation is the transpose from the lesson plus a row reverse from the arrays chapter, and once we wrote it as one formula, the code was two loops and one line.**
