## Problem

**We get a grid of scores with `n` rows (players) and `m` columns (rounds). For each row we must find the best score and the first column where it appears. Then we must find the best cell of the whole grid, the first one in row-major order on a tie. We write two functions: `firstMaxIndex(row)` and `overallBest(g, cols)`.**

```text
Input                Output
4 4                  9 3
5 -2 9 9             -3 2
-7 -3 -3 -8          12 2
4 12 1 12            12 3
6 0 12 3             3 2
```

Player 1 has `9` in rounds 3 and 4, so round `3` is printed. Player 2 has only negative scores, and the best is `-3`. The score `12` appears three times, and the first one in row-major order is player `3`, round `2`.

This problem looks like "find the max", which we have done many times. But it hides **three traps**, one in each part of the answer: which column on a tie, where the max starts, and which row wins on a tie. Let's find all three before we write code.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and `m`, then `n` lines of `m` scores. **Line `r` is row `r`**, and row `r` is one player.
- For **each row**, we print two numbers: the **best score** of that row and the **first column** where it appears.
- After all rows, we print **one more line**: the row and the column of the best score of the whole grid.
- Scores can be **negative or zero**. The best score of a row can be negative.
- Ties have rules. Inside a row, the **first column** wins. In the whole grid, the **first cell in row-major order** wins: the smaller row first, and inside the same row the smaller column.
- The output counts rows and columns **from 1**. Our functions count **from 0**, and the harness adds 1.

That last point is worth saying twice. The functions return indexes from 0, because that is how arrays work. The story numbers players and rounds from 1. The harness does the `+ 1`, so our functions never need to think about it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int firstMaxIndex(const vector<int>& row) {
    int bestC = 0;
    // walk the row, move bestC when a better score appears
    return bestC;
}

pair<int, int> overallBest(const vector<vector<int>>& g, const vector<int>& cols) {
    int bestR = 0;
    int bestC = cols[0];
    // walk the rows, move (bestR, bestC) when a better row appears
    return {bestR, bestC};
}
```

We don't know the loops yet. But we know what goes in and what comes out. `firstMaxIndex` gets one row and returns one column. `overallBest` gets the grid and the answers of all rows, and returns a pair. In Java the pair is an `int[]` of length 2; in Python it is a tuple.

> **Note:** The harness calls `firstMaxIndex` for every row first, and only then calls `overallBest`. So `overallBest` does not need to search the rows again: `cols[r]` already tells it where the best of row `r` is.

### Questions about the grid

- Can the grid be empty? **No**. There is at least 1 row and 1 column.
- How big can it be? **Up to 500 rows, 500 columns, and at most 5·10^4 cells.**
- Is it always square? **No**. `n` and `m` can be different.
- Can a row have only one cell? **Yes**, when `m = 1`. Then that cell is the best of its row.

### Questions about the scores

- Can a score be negative? **Yes**. Wrong answers cost points.
- Can a score be 0? **Yes**.
- Can a whole row be negative? **Yes**. And then its best score is negative too.
- How big is a score? **From -10^9 to 10^9.** A 32-bit `int` holds that, since its limit is about 2.1·10^9, and we never add scores, we only compare them.
- Can two scores in a row be equal? **Yes**. And two rows can share the same best score.

> **Note:** "Can the values be negative?" is the question that kills the habit of starting a max at 0. If the answer is yes, the max must start at a real value from the data.

### Questions about the output

- `n + 1` lines. Each of the first `n` lines has a score and a column from 1. The last line has a row and a column, both from 1.
- Is there always an answer? **Yes**. Every row has at least one score, so every row has a best, and the grid has a best cell.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one we write the input grid and the lines we expect.

```text
4 4
5 -2 9 9        9 3
-7 -3 -3 -8     -3 2
4 12 1 12   ->  12 2
6 0 12 3        12 3
                3 2
```

**Why this example?** It has all three traps at once. Row 1 has a tie for its max (columns 3 and 4). Row 2 is all negative. And the best score `12` appears in two different rows, so the overall answer needs the tie rule too. It is small enough to keep in our head.

```text
2 1
-5              -5 1
-5          ->  -5 1
                1 1
```

**Why this example?** One column, so each row has only one score. Both rows have the same score, and it is negative. The overall answer must be the first row, `1 1`.

```text
3 3
9 1 1           9 1
1 1 1       ->  1 1
1 1 9           9 3
                1 1
```

**Why this example?** The first and the last row share the top score. Any code that lets a later row win a tie, or that only looks at the last row, prints `3 3` here instead of `1 1`.

```text
1 1
5           ->  5 1
                1 1
```

**Why this example?** The smallest grid. One cell is the best of its row and of the grid. Our loops must still return a real answer when they run zero times.

We will use the first example for our hand run, because it covers every trap.

Some observations:

- The best of one row is the old "max of an array" problem, with one change: we return **where** the max is, not only what it is.
- If we keep the **column** of the best score, we also know the score: it is `row[bestC]`. So one variable is enough.
- "First on a tie" means: move only when a score is **strictly bigger**. An equal score must not move us.
- Row-major order is the order in which we read the grid: row 0 left to right, then row 1, and so on. So if we walk the rows in order and move only on a strictly bigger value, the first cell in that order wins by itself.
- The best cell of the grid is always the best cell of some row. So `overallBest` only has to compare `n` values, one per row: `g[r][cols[r]]`.

### Brute force

The most direct idea uses the tools we already know. For each row, find the biggest value with a library function, then search the row again for the first place where it appears. For the whole grid, write down every cell in row-major order, find the biggest value, and take the first cell that has it.

```python
for r in range(n):
    top = max(g[r])
    print(top, g[r].index(top) + 1)

cells = [(g[r][c], r, c) for r in range(n) for c in range(m)]
top = max(v for v, _, _ in cells)
for v, r, c in cells:
    if v == top:
        print(r + 1, c + 1)
        break
```

This is correct. `index` returns the first place, so the tie rule inside a row is right, and the list `cells` is in row-major order, so the first match is the right cell for the grid.

But look at the work. Each row is walked twice: once by `max` and once by `index`. The whole grid is walked again to build `cells`, once more to find `top`, and once more to find the first match. And `cells` holds a copy of every cell. With 5·10^4 cells this still runs fast, so the brute force is not too slow here. Its real problem is different: it hides the tie rules inside library calls. In an interview we must show that we know **why** the first one wins, and in C or Java we may not have `index` at hand. Let's write the loops ourselves.

### Optimal

**Part 1: the first max of one row.** We start `bestC` at column 0. Column 0 holds a real score, so this start is safe even when every score is negative. Then we walk the rest of the row and move `bestC` only when we see a strictly bigger score.

```python
def first_max_index(row):
    best_c = 0
    for c in range(1, len(row)):
        if row[c] > row[best_c]:
            best_c = c
    return best_c
```

Let's run it by hand on row 0 of our example, `5 -2 9 9`, starting from index 0:

- `best_c = 0`, so the best so far is `row[0] = 5`.
- `c = 1`: `-2 > 5`? No. `best_c` stays `0`.
- `c = 2`: `9 > 5`? Yes. `best_c = 2`.
- `c = 3`: `9 > 9`? No, they are equal. `best_c` stays `2`.

So the answer is column `2`, which the harness prints as round `3`. The tie is handled by the `>` alone; we wrote no extra code for it.

Now row 1, `-7 -3 -3 -8`:

- `best_c = 0`, best so far `-7`.
- `c = 1`: `-3 > -7`? Yes. `best_c = 1`.
- `c = 2`: `-3 > -3`? No. Stays `1`.
- `c = 3`: `-8 > -3`? No. Stays `1`.

The answer is `-3` in column `1`, printed as round `2`. A negative best score, and nothing special was needed.

Row 2, `4 12 1 12`: `best_c` moves to `1` at `c = 1`, and stays there, because the second `12` only ties. Row 3, `6 0 12 3`: `best_c` moves to `2` at `c = 2`. So `cols = [2, 1, 1, 2]`.

**Part 2: the best cell of the grid.** Now we compare one value per row: the best of row `r` is `g[r][cols[r]]`. We start with row 0, which is a real row, and walk the other rows in order. We move only on a strictly bigger value.

```python
def overall_best(g, cols):
    best_r = 0
    best_c = cols[0]
    for r in range(1, len(g)):
        c = cols[r]
        if g[r][c] > g[best_r][best_c]:
            best_r = r
            best_c = c
    return best_r, best_c
```

Hand run on our example, with `cols = [2, 1, 1, 2]`:

- Start: `best_r = 0`, `best_c = 2`, best value `g[0][2] = 9`.
- `r = 1`: the best of row 1 is `g[1][1] = -3`. `-3 > 9`? No.
- `r = 2`: the best of row 2 is `g[2][1] = 12`. `12 > 9`? Yes. `best_r = 2`, `best_c = 1`.
- `r = 3`: the best of row 3 is `g[3][2] = 12`. `12 > 12`? No, it only ties. We stay at row 2.

The answer is row `2`, column `1`, printed as `3 2`. It matches.

Why is this the first cell in row-major order? Because two kinds of ties are possible, and both are handled. A tie **inside** a row is solved by `firstMaxIndex`, which keeps the first column. A tie **between** rows is solved here, because a later row with an equal value does not move us. Any cell with the top value in an earlier row would have been picked first, and any cell with the top value earlier in the same row is the one `cols[r]` already points to.

Let's recap what we found:

1. Keep a **position**, not just a value. The value is always `row[bestC]`.
2. **Start from real data**: column 0, row 0. Never from the number 0.
3. Move only on **strictly bigger**. That one `>` gives us "the first one wins" for free.

Now let's look at the wrong turns, because this problem is mostly about them.

**Wrong turn 1: `>=` instead of `>`.** It feels harmless: "bigger or equal, what's the difference?" On row 0, `5 -2 9 9`, the step `c = 3` now asks `9 >= 9`, which is true, so `best_c` moves to `3`. We print round `4` instead of `3`. On the overall step, `12 >= 12` moves us to row 3, and we print `4 3` instead of `3 2`. **Lesson: on a tie, `>` keeps the first and `>=` keeps the last. Pick the one the statement asks for.**

**Wrong turn 2: starting the max at 0.** Many people write `best = 0` and then `if row[c] > best`. On row 1, `-7 -3 -3 -8`, no score is bigger than 0, so `best` stays 0 and the column stays at its start. We print `0 1`: a score of 0 that nobody made. **Lesson: a max starts at the first real value, not at a number we made up.**

**Wrong turn 3: reading the overall answer from leftovers.** Some code finds each row's best with variables `best` and `bestC`, resets them at the start of every row, and after the loop prints `n` and `bestC + 1` as if they were the answer for the whole grid. But after the loop those variables only hold the **last** row. On our example that prints `4 3`. It is right only when the best score happens to be in the last row, which is why it can pass a few tests and still be wrong. **Lesson: a value that belongs to the whole grid needs its own variable, set before the row loop and changed only by a better row.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `firstMaxIndex` start `bestC` at 0, a real column? Yes.
- Does its loop start at `c = 1`, since column 0 is already the best so far? Yes. With `m = 1` the loop runs zero times and returns 0, which is right.
- Is the compare `>`, not `>=`, in **both** functions? Yes.
- Does `overallBest` start at row 0 with `cols[0]`, and walk rows from 1 in order? Yes.
- Do we return indexes from 0 and let the harness add 1? Yes.
- In C++ and Java, do we use `int`? Yes: the scores fit in 32 bits and we only compare them.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Inside each row, see when `best_c` moves and when a tie leaves it alone; then see `overall_best` move only once.

[[visual:max-in-each-row-dry-run]]

### What is the time complexity?

`firstMaxIndex` looks at each cell of its row once, and it is called once per row, so all rows together take `O(n · m)`. `overallBest` looks at one value per row, so it takes `O(n)`. The total time complexity is `O(n · m)`, and we cannot do better, because the best score could be in any cell, so every cell must be read at least once.

### What is the space complexity?

`O(n)` extra for the array `cols`. The grid itself is the input. We never copy it and never build a list of all cells, unlike the brute force.

### Interesting observations

- Keeping the **index** of the best value is stronger than keeping the value. From the index we get the value back, but from the value alone we cannot get the index.
- The choice between `>` and `>=` is the whole tie rule. It is one character, so it is easy to get wrong and easy to fix.
- The row results are reused. `overallBest` does not walk the grid again, because the best of the grid must be the best of some row. Solving a small part first and building on it is a habit worth keeping.
- Row-major order is just the reading order. When a loop visits cells in that order and keeps the first strictly better one, "the first in row-major order" comes for free.
- The output mixes counting from 0 and from 1. Keeping all `+ 1` in one place, the harness, means our functions can stay in array indexes.

### Common mistakes

- Using `>=` in the row scan, which prints the **last** column of the best score.
- Using `>=` in the overall compare, which picks the **last** row among equal best scores.
- Starting the best score at 0, which breaks rows where every score is negative.
- Printing the overall answer from the variables of the last row instead of keeping a separate best for the grid.
- Forgetting the `+ 1`, or adding it twice. Our functions return indexes from 0; the harness adds 1 once.
- Mixing `n` and `m` in the loops. Rows go up to `n - 1`, columns up to `m - 1`.

### Edge cases our tests check

A 1 × 1 grid, a single row, a single column, every score equal, every score 0, rows of only negative scores, the smallest score `-1000000000` and the biggest `1000000000`, ties inside rows (many rows have their max twice), ties between rows (the top score in the first and in the last row), grids where the overall best is in the last row and grids where it is in the first, and grids with 5·10^4 cells.

### Interview follow-ups

- "Now print the **last** column of the max in each row." Change one `>` to `>=` in `firstMaxIndex`. That is the same character we were careful about, now on purpose.
- "Print the best score of each **column** instead." Swap the loops: fix `c`, walk `r`. The tie rule moves to "the first row".
- "Find the second-best score of the grid." Keep two values, the best and the second best, and update both as you walk. Be clear about ties: is a second copy of the best also the second best?
- "Can you do it in one pass, with no `cols` array?" Yes: while you scan row `r`, you already have its best when the row ends, so compare it with the grid's best right there. The time stays `O(n · m)`; only the extra array goes away.

**Reflection links a new idea to an old one: the max of an array, which we know well, becomes a max with a position; and the position, together with a strict `>`, is what answers every "which one comes first" question.**
