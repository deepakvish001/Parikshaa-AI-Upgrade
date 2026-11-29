## Problem

**We get a map of `#` (land) and `.` (water) with `n` rows and `m` columns. Count the land cells that have no land among their 4 side neighbours, and count the land cells on the border of the map. Print both numbers.**

```text
Input          Output
4 3            3 4
#.#
.#.
...
.##
```

The land at `(0, 0)`, `(0, 2)` and `(1, 1)` touch only at corners, and corners do not count, so all three are lone. `(3, 1)` and `(3, 2)` sit side by side, so they are not lone. On the border are `(0, 0)` and `(0, 2)` in the first row and `(3, 1)` and `(3, 2)` in the last row: 4 cells.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This problem has two small questions in one, and both are about **where a cell is**. The code is short, but almost every line has a place where `n` and `m`, or `r` and `c`, can be mixed up.

> **Note:** In an interview, ask your questions before you write code. For any neighbour question, ask two things first: which cells count as neighbours (4 or 8?), and what happens at the edge of the grid?

Let's break the statement into its **key parts**:

- The input is a **grid of characters**: each row is a string of `#` and `.`.
- A **lone** cell is a `#` with **no `#` among its 4 side neighbours**: up, down, left, right. This is important: **diagonals do not count**.
- A neighbour **outside the map does not exist**. It is not land, and we must not read it.
- A **border** cell is a `#` in **row `0`, row `n - 1`, column `0` or column `m - 1`**. Rows go with `n`, columns go with `m`.
- The two counts are separate. One cell can be in both.
- The map does **not** have to be square. `n` and `m` can be very different.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countLone(const vector<string>& g) {
    // for each '#': count land among the 4 neighbours; lone if 0
}

int countBorder(const vector<string>& g) {
    // for each '#': is it in the first or last row or column?
}
```

We don't know the bodies yet. But we know that each function walks every cell once, and each returns one number.

### Questions about the map

- Can the map be a single cell? **Yes**. A single `#` is lone **and** on the border.
- Can it be a single row or a single column? **Yes**. Then every cell is on the border.
- How big can it be? **Up to 500 × 500**, so 250000 cells.
- Can there be no land at all? **Yes**. Then both numbers are 0.
- Is it square? **Not always.** This matters for the border test.

### Questions about the neighbours

- How many neighbours does a cell have? **Up to 4.** A corner cell has 2, an edge cell has 3, and a cell in a single-cell map has 0.
- Do diagonal cells count? **No.**
- Is a cell outside the map land? **No**, it does not exist. So a `#` in the corner with water on its 2 real neighbours is lone.

### Questions about the output

- Two numbers on one line: lone first, then border.
- Can a number be 0? **Yes.**
- How big? The border count is at most `2 · n + 2 · m - 4` (or `n · m` for a single row or column). The lone count can be as big as about half the map, in a checkerboard.

> **Note:** Writing "rows go with `n`, columns go with `m`" in your notes before coding sounds silly. It prevents the most common bug in this problem.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
##..#
....#
.#...          ->  1 5
```

**Why this example?** It has land in pairs (not lone) and one lone cell. Every land cell is on the border, but for different reasons: row 0, the last column, and the last row. It is not square, so it also tests that we use `n` and `m` in the right places.

```text
#.#
.#.
...
.##            ->  3 4
```

**Why this example?** Three land cells touch only at corners. With 4 neighbours they are all lone; with 8 neighbours none of them is. And the last row is row 3, while `m - 1` is 2, so code that mixes them up gets the border wrong.

```text
...
.#.
...            ->  1 0
```

**Why this example?** One lone cell in the middle, nothing on the border. It checks that a cell with 4 real neighbours, all water, is counted.

```text
###
#.#
###            ->  0 8
```

**Why this example?** A ring of land. Every land cell has a land neighbour, so nothing is lone, and all 8 are on the border.

We will use the first example for the hand run. It is small, not square, and has both lone and non-lone land.

Some observations:

- Both questions are about **one cell at a time**. We never need to follow land around, only look at the cells right next to it. (Following land to find whole islands is called flood fill, and it comes in a later stage.)
- The border test needs **only `r` and `c`**, not the grid around the cell.
- The lone test needs the **4 neighbours**, and some of them may be outside the map.
- Every cell must be looked at, so we need at least `O(n · m)` steps.

### Brute force

The most direct idea: for each land cell, write the four checks one by one. Each check guards itself so that it never reads outside the map.

```python
for r in range(n):
    for c in range(m):
        if g[r][c] != "#":
            continue
        up = r > 0 and g[r - 1][c] == "#"
        down = r < n - 1 and g[r + 1][c] == "#"
        left = c > 0 and g[r][c - 1] == "#"
        right = c < m - 1 and g[r][c + 1] == "#"
        if not (up or down or left or right):
            lone += 1
        if min(r, n - 1 - r, c, m - 1 - c) == 0:
            border += 1
```

This is correct. The `and` stops early, so `g[r - 1][c]` is never read when `r = 0`. The border test says: "the distance to the nearest edge is 0". It is `O(n · m)` and fast enough.

But look at the four lines. They are almost the same, each with a different `+ 1` or `- 1` and a different limit. Writing them by hand is where mistakes hide: one `n` where an `m` should be, or one `r < n` instead of `r < n - 1`. And when a later problem needs 8 directions, we would copy them eight times.

### Optimal

The lesson gave us a better tool: **direction arrays**. Write the four moves once, as pairs of a row change and a column change:

```text
up: (-1, 0)   down: (1, 0)   left: (0, -1)   right: (0, 1)
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]
```

Then one loop over `k = 0..3` visits every neighbour `(nr, nc) = (r + dr[k], c + dc[k])`. And **one** bounds check covers all four directions: the neighbour exists only when `0 ≤ nr < n` and `0 ≤ nc < m`.

For each land cell we count its land neighbours, `friends`. If `friends` is 0, the cell is lone.

```python
def count_lone(g):
    n = len(g)
    m = len(g[0])
    lone = 0
    for r in range(n):
        for c in range(m):
            if g[r][c] != "#":
                continue
            friends = 0
            for k in range(4):
                nr = r + DR[k]
                nc = c + DC[k]
                if 0 <= nr < n and 0 <= nc < m and g[nr][nc] == "#":
                    friends += 1
            if friends == 0:
                lone += 1
    return lone
```

The border is one condition. Rows are compared with `n`, columns with `m`:

```python
def count_border(g):
    n = len(g)
    m = len(g[0])
    border = 0
    for r in range(n):
        for c in range(m):
            if g[r][c] == "#" and (r == 0 or r == n - 1 or c == 0 or c == m - 1):
                border += 1
    return border
```

Let's run it by hand on the first example, starting from row 0. Here `n = 3`, `m = 5`.

```text
##..#
....#
.#...
```

Lone cells first:

- `(0, 0)`: up `(-1, 0)` is outside, skip. Down `(1, 0)` is `.`. Left `(0, -1)` is outside. Right `(0, 1)` is `#`. `friends = 1`, not lone.
- `(0, 1)`: left `(0, 0)` is `#`. `friends = 1`, not lone.
- `(0, 4)`: down `(1, 4)` is `#`. Not lone.
- `(1, 4)`: up `(0, 4)` is `#`. Not lone.
- `(2, 1)`: up `(1, 1)` is `.`, down `(3, 1)` is outside, left `(2, 0)` is `.`, right `(2, 2)` is `.`. `friends = 0`, so `lone = 1`.

Border cells next:

- `(0, 0)`, `(0, 1)`, `(0, 4)`: `r == 0`. That is 3.
- `(1, 4)`: `c == m - 1 = 4`. That is 4.
- `(2, 1)`: `r == n - 1 = 2`. That is 5.

We print `1 5`. Correct.

Let's also run the lone test on the second example, because that is where the corners matter. Here `n = 4`, `m = 3`.

- `(0, 0)`: down `(1, 0)` is `.`, right `(0, 1)` is `.`, up and left are outside. `friends = 0`, lone.
- `(0, 2)`: down `(1, 2)` is `.`, left `(0, 1)` is `.`, up and right are outside. Lone.
- `(1, 1)`: up `(0, 1)`, down `(2, 1)`, left `(1, 0)` and right `(1, 2)` are all `.`. Lone. Its corners `(0, 0)` and `(0, 2)` are land, but corners are not neighbours here.
- `(3, 1)`: right `(3, 2)` is `#`. Not lone.
- `(3, 2)`: left `(3, 1)` is `#`. Not lone.

So `lone = 3`. For the border, `(0, 0)` and `(0, 2)` have `r == 0`, and `(3, 1)` and `(3, 2)` have `r == n - 1 = 3`. That is 4, and we print `3 4`.

Let's recap what we found:

1. Four directions, written once in `dr` and `dc`, and one loop over them.
2. One bounds check, `0 ≤ nr < n` and `0 ≤ nc < m`, before every read of a neighbour.
3. A border test that ties rows to `n` and columns to `m`.

Now let's look at the wrong turns one at a time. Each of them passes some tests and fails others, which makes them hard to spot.

**Wrong turn 1: 8 neighbours.** In many grid problems "around a cell" means all 8 cells, so people reach for 8 directions by habit. On the second example, `(0, 0)` and `(1, 1)` touch at a corner, so with 8 directions neither is lone, and we print `0 4` instead of `3 4`. **Lesson: read which neighbours count before you copy a direction table. Here it says up, down, left and right.**

**Wrong turn 2: using `m` in the row test.** It is easy to type `r == m - 1` when you mean the last row, especially after writing `c == m - 1` on the same line. On a square map it is the same, so square tests pass. On the second example, `n = 4` and `m = 3`, so `r == m - 1` means `r == 2`. Row 2 has no land, and row 3, the real last row, is checked only through its columns: `(3, 2)` is in the last column and still counts, but `(3, 1)` is missed. We print `3 3`. On a tall map it goes the other way: a middle row is counted as border. **Lesson: rows go with `n`, columns go with `m`, and always test on a map that is not square.**

**Wrong turn 3: no bounds check.** Without `0 ≤ nr < n` and `0 ≤ nc < m`, a land cell in row 0 reads row `-1`. In Python, `g[-1]` quietly reads the **last** row, which gives a wrong count with no error. In Java, it throws an exception. In C++, it reads memory outside the array, which is undefined behaviour: the program may crash, or print a wrong answer, or seem to work. **Lesson: check the bounds before you read the neighbour, every time, in the same `if`.**

> **Note:** The order inside the `if` matters. `0 <= nr < n and 0 <= nc < m and g[nr][nc] == "#"` checks the bounds first. If you put `g[nr][nc] == "#"` first, the read happens before the check and the check is useless.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the direction arrays `dr = {-1, 1, 0, 0}` and `dc = {0, 0, -1, 1}`, four pairs, no diagonals? Yes.
- Does the bounds check use `n` for `nr` and `m` for `nc`? Yes.
- Is the bounds check before the read of `g[nr][nc]`? Yes.
- Is `friends` reset to 0 for every land cell? Yes, it is set inside the loop.
- Does the border test use `n - 1` for rows and `m - 1` for columns? Yes.
- Do we only count `#` cells in both functions? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in getting `n`, `m`, `r` and `c` in the right places.

## Testing / Reflection

Let's watch the code on the first sample, step by step: first each lone cell, then each land cell on the border.

[[visual:island-cells-dry-run]]

### What is the time complexity?

Each cell is visited once in each function, and a land cell looks at 4 neighbours. So the time complexity is `O(4 · n · m)`, which is `O(n · m)`. The brute force is the same; the difference is only in how easy the code is to get right.

### What is the space complexity?

`O(1)` extra: a few counters and the two small direction arrays. The map itself takes `O(n · m)`.

### Interesting observations

- The direction arrays turn four nearly equal lines into one loop. Changing to 8 neighbours would mean changing only the arrays, not the logic.
- One bounds check, written once, protects all four directions. This is the same check as in the lesson's peak counting.
- The border test and the lone test do not depend on each other, so splitting them into two functions made each one easy to test.
- The two counts can share cells. A lone `#` in a corner adds 1 to both numbers, and that is correct: they answer two different questions. Trying to "avoid double counting" here would be a bug.
- The biggest lone count comes from a checkerboard: every other cell is land, and no two land cells share a side. On a 500 × 500 map that is 125000 lone cells, which our tests include.
- A lone cell is a one-cell island. Counting islands of any size needs to follow land from cell to cell. That is flood fill, and it builds directly on the neighbour loop you just wrote.

### Common mistakes

- Using 8 directions instead of 4.
- Writing `r == m - 1` or `nr < m` for rows.
- Reading the neighbour before checking the bounds.
- In Python, trusting `g[-1]`: it is not an error, it is the last row, so the bug is silent.
- Forgetting that a single-row or single-column map has every cell on the border.
- Starting `friends` outside the cell loop, so it keeps counting from the previous cell.

### Edge cases our tests check

A single land cell and a single water cell, a single row, a single column, a lone cell in the middle, a ring of land, wide and tall checkerboards (all lone with 4 neighbours, none with 8), a 2 × 2 block in the middle, a map with only water, land only in the last row of a wide map, a tall map where row `m - 1` is not the last row, a full map of land, and maps up to 500 × 500.

### Interview follow-ups

- "Count land cells that have exactly 2 land neighbours." Same loop, test `friends == 2`.
- "Use 8 neighbours instead." Extend `dr` and `dc` to 8 pairs; nothing else changes.
- "Count the islands, of any size." That needs flood fill (a later stage): from each unvisited land cell, visit all land reachable through side neighbours.
- "Count the water cells that touch the border." Same border test, with `.` instead of `#`.

**Reflection links a new idea to an old one: the lone test is the lesson's neighbour loop with its bounds check, and the border test is the lesson's border rule, both done carefully with rows tied to `n` and columns tied to `m`.**
