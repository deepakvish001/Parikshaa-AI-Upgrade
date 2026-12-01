## Problem

**A terrace is a grid of free (`.`) and blocked (`#`) tiles. Find the area of the largest rectangle that covers only free tiles. Do it by turning every row into a histogram of column heights and solving each histogram with a stack.**

```text
Input      Output
3 4        8
.#..
....
....
```

The best sheet covers the last two rows completely: 2 rows times 4 columns, 8 tiles. The first row cannot join, because of the tank in column 2.

## Understand The Problem

Let's not jump to code. In the lesson we found the largest rectangle in a **histogram**: bars of different heights standing on one line. A terrace is two-dimensional, and the blocked tiles can be anywhere. So the first job is not coding at all. It is to **see a histogram inside the grid**. Once we see it, the lesson's stack does the rest.

> **Note:** In an interview, when a 2D grid problem asks for the "largest rectangle", ask yourself: "if I fix the bottom row of the rectangle, what does the rest look like?" Fixing one side of a 2D shape often turns it into a 1D problem you already know.

Let's break the statement into its **key parts**:

- The terrace has `n` rows and `m` columns of tiles.
- A tile is **free** (`.`) or **blocked** (`#`).
- The sheet is an **axis-aligned rectangle**: its sides run along the tile lines.
- Every tile under the sheet must be **free**.
- We print the **area**, the number of tiles covered.
- If there is **no free tile**, the answer is **`0`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long largestFreeRectangle(const vector<string>& grid) {
    // height[c]: free tiles in an unbroken run in column c, ending at the current row
    // for each row: update the heights, then solve the histogram with a stack
    // answer: the best histogram over all rows
}
```

We don't know every line yet. But we know there will be an array of `m` heights, one pass per row, and a histogram routine inside.

### Questions about the input

- How big is the terrace? **At most `4 · 10^5` tiles**, with `n` and `m` each at most `1000`.
- Can every tile be blocked? **Yes.** Then the answer is `0`.
- Can every tile be free? **Yes.** Then the answer is `n · m`.
- Can the terrace be one row or one column? **Yes.** Then it is the longest run of free tiles.

### Questions about the rectangle

- Must the sheet be a square? **No.** Any width and height.
- Can it touch the edges of the terrace? **Yes.** Edges are fine; only `#` tiles stop it.
- Does a single free tile count? **Yes**, as area `1`.
- How big can the answer be? **At most `4 · 10^5`**, which fits in an `int`. We still multiply in `long long`, the habit from the lesson.

> **Note:** Only one number is asked for: the area. We never have to say where the sheet goes. That keeps the code small, and it means we can stop thinking about the rectangle's position once we have its size.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Rows and columns count from 0.

```text
.#..
....
....        ->   8
```

**Why this example?** It is sample 1. A tall narrow sheet in column 0 has area `3`. A wide sheet over the last two rows has area `8`. The best rectangle is not the tallest one. And the tank in row 0 cuts column 1 short, so the first row cannot join the wide sheet.

```text
..#..
.....
#...#
.....        ->   9
```

**Why this example?** It is sample 2. The best sheet is the 3 x 3 block in rows 1 to 3 and columns 1 to 3. It touches no edge on the left or right: the tiles `#` at the ends of row 2 stop it. The answer can be in the middle of the terrace, surrounded by blocked tiles.

```text
###
###        ->   0
```

**Why this example?** No free tile at all. The answer is `0`, and the code must not crash on rows where every height is `0`.

Some observations:

- Every rectangle has a **bottom row**. If we fix the bottom row `r`, the rectangle is a set of neighbouring columns, and a height `h`.
- For a fixed bottom row `r`, column `c` can reach up only as far as its **unbroken run of free tiles** ending at row `r`. Call that `height[c]`.
- So for a fixed bottom row, the terrace looks like a **histogram**: bar `c` has height `height[c]`. The best sheet with bottom row `r` is the largest rectangle in that histogram.
- `height` is easy to update from one row to the next: a free tile adds `1`, a blocked tile resets to `0`.

Here is the picture for sample 2 with the bottom row fixed at row 3. Each column's bar is its unbroken run of free tiles ending at row 3, drawn with `|`:

```text
row 0   . . # . .          column    0 1 2 3 4
row 1   . . . . .          height    1 4 3 4 1
row 2   # . . . #
row 3   . . . . .                      |   |
                                       | | |
                                       | | |
                                     | | | | |
```

The tank at the top of column 2 makes that bar one shorter. The tanks at the ends of row 2 cut columns 0 and 4 down to `1`. The best rectangle under this skyline is height `3` over columns 1 to 3: the same `9` tiles we found on the terrace. Turning the grid into this picture is the whole trick; the rest is the lesson. Every row gets its own picture like this one, and we solve all of them.

### Brute force

The most direct idea tries every rectangle: every top row, bottom row, left column and right column. To check that a rectangle has no blocked tile, keep a 2D prefix sum of blocked tiles, so each check is `O(1)`. There are about `n^2 m^2 / 4` rectangles. For a `400 x 1000` terrace that is `4 · 10^10`. Far too many, but it is a perfect checker for tiny grids.

A better slow idea uses the observation. Keep the column heights, and for every row solve the histogram slowly: fix the left edge, walk right, and keep the lowest bar so far.

```python
for left in range(m):
    low = height[left]
    for right in range(left, m):
        low = min(low, height[right])
        best = max(best, low * (right - left + 1))
```

This is correct, and it is `O(m^2)` per row, `O(n · m^2)` in all. On a `400 x 1000` terrace that is about `400 · 10^6 / 2 = 2 · 10^8` steps. In Python that takes minutes. We need each row in `O(m)`.

### Optimal

Each row is a histogram, and the lesson's stack solves a histogram in `O(m)`. So the whole plan is:

1. Start with `height = [0] * m`.
2. For every row: update `height` (free: `+1`, blocked: `0`), then run the histogram stack on it.
3. The answer is the best area over all rows.

Here is the histogram part again, in the form we use. The stack holds indices of bars whose heights **rise** from bottom to top. A new bar `j` pops every bar that is **at least as tall**. When bar `top` is popped, it is the **lowest** bar of the widest rectangle that uses its full height: that rectangle stops on the right just before `j` (the first bar on the right that is not taller), and on the left just after the new top of the stack (the first bar on the left that is lower). An extra bar of height `0` at `j = m` pops everything at the end of the row.

```python
for j in range(m + 1):
    cur = height[j] if j < m else 0
    while stack and height[stack[-1]] >= cur:
        top = stack.pop()
        left = stack[-1] if stack else -1
        area = height[top] * (j - left - 1)
        best = max(best, area)
    stack.append(j)
```

The width is `j - left - 1`: the columns strictly between `left` and `j`.

**Why is the answer right?** Two directions.

- Every rectangle under the histogram of row `r` is a real free sheet. If it covers columns `c1..c2` with height `h`, each of those columns has at least `h` free tiles in a row ending at row `r`. So the `h` rows ending at `r` are free in all those columns.
- Every free sheet is found. Take any all-free sheet with bottom row `r`, columns `c1..c2` and height `h`. Each of its columns has a run of at least `h` free tiles ending at `r`, so `height[c] ≥ h` for all of them. The sheet fits under the histogram of row `r`, and the histogram's largest rectangle is at least as big.

So the best over all rows of "largest rectangle in the histogram" is exactly the best free sheet.

Let's run it by hand on sample 1. The heights after each row are:

```text
row 0  .#..   height = 1 0 1 1   best in this row: 2
row 1  ....   height = 2 1 2 2   best in this row: 4
row 2  ....   height = 3 2 3 3   best in this row: 8
```

And here is the stack on row 2, `height = 3 2 3 3`:

```text
j  cur  what happens                                         stack
0  3    push 0                                               0
1  2    pop 0 (3 >= 2): left = -1, width 1-(-1)-1 = 1, area 3
        push 1                                               1
2  3    push 2                                               1 2
3  3    pop 2 (3 >= 3): left = 1, width 3-1-1 = 1, area 3
        push 3                                               1 3
4  0    pop 3 (3 >= 0): left = 1, width 4-1-1 = 2, area 6
        pop 1 (2 >= 0): left = -1, width 4-(-1)-1 = 4, area 8
        push 4                                               4
```

The bar of height `2` at column 1 is popped last, by the extra bar at `j = 4`. Nothing on its left is lower, so its rectangle spans all four columns: `2 · 4 = 8`.

> **Note:** At `j = 3` the bar at column 2 is popped by an **equal** bar, and its width comes out as only 1. That is fine: the equal bar at column 3 stays on the stack and later gets the full width 2. With `>=`, among equal bars the **last** one measures the full width. You may use `>` instead; then the first one does. Either way, the best area is found once.

#### A wrong turn: not resetting the height

A tempting update is "add 1 for every free tile". Then a column's height counts **all** free tiles above it, even across a water tank. Take this terrace:

```text
.
#
.
```

At the last row, the height would be `2`, and the answer `2`. But the tank in the middle splits the column: the real answer is `1`. **Lesson: a histogram bar must be a solid bar. The run of free tiles must be unbroken, so a blocked tile resets it to `0`.**

#### A wrong turn: forgetting the bar of height `0`

Some code runs `j` only up to `m - 1`. Then the bars still on the stack at the end of the row are never measured. On a terrace that is free everywhere, the heights rise or stay equal, and the widest rectangles are measured only at the end. A single free row `...` gives `2` instead of `3`. **Lesson: when a stack waits for "the next lower bar", decide what happens to the bars that never meet one. A sentinel bar of height `0` is the simplest answer.**

#### A wrong turn: width off by one

Writing `j - left` instead of `j - left - 1` counts the lower bar at `left` as part of the rectangle. On `.` (one free tile) it gives `1 · (1 - (-1)) = 2`. **Lesson: when you compute a width from two boundaries that are not included, check it on the smallest case: one bar, both boundaries outside.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `height` updated **before** the histogram of the row? Yes.
- Does a blocked tile set the height to `0`? Yes.
- Does `j` run to `m`, with a bar of height `0` there? Yes.
- Is the width `j - left - 1`, with `left = -1` for an empty stack? Yes.
- Is the stack empty at the start of every row? Yes: the bar of height `0` pops everything, and we start a fresh stack.
- Is the area multiplied in a 64-bit type? Yes, out of habit; here it is at most `4 · 10^5`.

We only keep **one** row of heights and one stack, both of size `m`. The grid itself is read row by row as strings. In C we do not even keep the grid: we read a row, update the heights, and forget it.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every pop measures one rectangle, and the best one is the wide sheet over the last two rows.

[[visual:terrace-patch-dry-run]]

### What is the time complexity?

Updating the heights is `O(m)` per row. In the histogram, each index `0..m` is pushed once and popped at most once, so it is also `O(m)` per row. With `n` rows the time complexity is `O(n · m)`: about `4 · 10^5` updates and as many pushes and pops on the largest terrace, against `2 · 10^8` steps for the slow histogram.

### What is the space complexity?

One array of `m` heights and a stack of at most `m + 1` indices: `O(m)` extra space, besides the input itself.

### Interesting observations

- The best rectangle always has a **lowest bar** in the histogram of its bottom row, and that bar is popped exactly when its rectangle is measured. Each pop measures one candidate. So each row has at most `m` candidates, not `m^2`.
- It does not matter which side we call the bottom. We could build heights from the bottom row upwards, or work with columns and row heights. The answer is the same.
- If the terrace is tall and narrow, the rows are short and the work per row is small. If it is wide and flat, there are few rows. The total is always `n · m`.
- An all-free terrace gives heights `1, 2, ..., n` in every column, and the last row's histogram is one flat block of area `n · m`.
- The best area never needs a row's histogram to be solved twice. Once a row is done, its heights are only used to build the next row's heights, so the work never grows as the terrace gets taller.
- A blocked tile does more than remove itself: it cuts every rectangle that would pass through it, in every row below it, until the column starts a new run. That is why one `#` in a big free terrace can halve the answer.

### Common mistakes

- Adding 1 for a free tile without resetting to `0` on a blocked tile.
- Forgetting the bar of height `0` at the end of a row.
- Width `j - left` instead of `j - left - 1`.
- Clearing `height` at every row, so only one-row rectangles are found.
- Keeping the whole grid of heights (`n · m` numbers) when one row is enough. It works, but it is wasteful.
- Reading the grid with a slow character-by-character input in Java or Python.

### Edge cases our tests check

A single tile (free and blocked), one row, one column, an all-free terrace, an all-blocked terrace, a column cut by a tank (the reset), a free block that touches the right wall (the flush), a skyline of free columns of random heights, whole blocked rows, a few rectangular tanks on a big terrace, and terraces of `4 · 10^5` tiles in both shapes, `400 x 1000` and `1000 x 400`.

### A longer hand run: sample 2

On sample 2 the heights are:

```text
row 0  ..#..   height = 1 1 0 1 1
row 1  .....   height = 2 2 1 2 2
row 2  #...#   height = 0 3 2 3 0
row 3  .....   height = 1 4 3 4 1
```

In row 3, the bar of height `3` at column 2 has bars at least as tall on both sides (`4` and `4`), and lower bars (`1`) just outside them. When it is popped, its rectangle spans columns 1 to 3: `3 · 3 = 9`. The bars of height `4` only reach width 1 (area 4), and the last bar of height `1` reaches width 5 (area 5). The best is `9`, the block in the middle. Try the stack table for row 3 yourself: you should pop column 1 at `j = 2`; then columns 3, 2 and 0 at `j = 4` (column 0 is popped by the equal bar of height `1`); and column 4 at `j = 5`.

### Why is the slow idea so slow?

The slow histogram tries every left edge and walks right. On a free terrace every bar is non-zero, so the walk never stops early, and each row costs about `m^2 / 2` steps. With `m = 1000` and `n = 400`, that is `2 · 10^8`. The stack does about `2m` moves per row instead, `8 · 10^5` in all. The trick is the same as in the lesson: a bar that is popped will never be the lowest bar of any rectangle further right, so the stack never looks at it again.

### Testing it yourself: a stress test

Generate small terraces, say up to `6 x 6`, with blocked tiles at chance 30%, and compare with the brute force over all rectangles. Add some all-free and all-blocked ones. Each wrong turn above fails within a few dozen terraces. To test speed, use one `400 x 1000` terrace with almost no blocked tiles: it is the worst case for the slow histogram.

### In each language

- **C++**: read each row as a `string`. Pass the stack vector in so it is not allocated again for every row.
- **Java**: `In.next()` gives each row as a `String`; `charAt(c)` reads a tile. Keep `int[] st` outside the row loop.
- **Python**: `split()` the whole input once; the rows are the tokens after `n` and `m`. Plain lists are fast enough for `4 · 10^5` tiles.
- **C**: read each row with `scanf("%s", row)` into a buffer of `m + 2` characters. Nothing else needs the grid.
- **JavaScript**: the same tokens as Python, and `Int32Array` for the heights and the stack.

### What the stack holds, in words

It helps to say the stack's meaning out loud. At column `j`, the stack holds the columns to the left of `j` whose bar is **lower than every bar after it** up to `j`. Those are the only columns that can still be the lowest bar of a rectangle that reaches `j`. A column that has a lower-or-equal bar after it is already finished: any rectangle that uses its full height must stop before that lower bar, and we measured that rectangle when we popped it. So the stack is the list of "rectangles still growing to the right", each with a fixed height and a fixed left edge.

Read this way, the three numbers in the area formula have plain meanings. `height[top]` is the height of the growing rectangle. `left` is the column just before it starts, the first lower bar on the left, which is the column under it on the stack. `j` is the first column where it cannot grow, because the bar at `j` is not taller.

### Why the bottom row, and not the top?

We could also fix the **top** row and look down. Then `height[c]` would count free tiles going downwards, and we would fill the rows from the bottom of the terrace up. It is the same algorithm upside down. We fix the bottom only because we read the input from the first row to the last, and the heights "from above" are ready exactly when the row arrives. Choosing the side that matches the input order lets us read each row once and throw it away.

### How the tests were built

The generator makes terraces of several kinds: random tiles with a chosen chance of being blocked; a free terrace with a few rectangular tanks; all free; all blocked; a skyline where each column is free from the bottom up to a random height; rows that are blocked completely; and random tiles plus a free block glued to the right wall, which catches a missing sentinel. Literal tests add the tiny cases: one tile, one row, one column, and the column cut by a tank, which catches a missing reset. The anti tests are the biggest flat terraces, `400 x 1000`, with very few blocked tiles, so that the slow histogram finds no early stop.

### Check yourself

Work these out before you read the answers.

- One row `..#...`. The heights are `1 1 0 1 1 1`, and the answer is the longest run of free tiles: `3`.
- One column of five tiles, `.`, `.`, `#`, `.`, `.`. The heights in that column go `1, 2, 0, 1, 2`, and the answer is `2`.
- The terrace `#.` over `..`. Row 1 has heights `1 2`. Popping column 1 gives `2 · 1 = 2`, and popping column 0 gives `1 · 2 = 2`. The answer is `2`: either the right column or the bottom row.
- A `3 x 3` terrace with only the middle tile blocked. The best sheets are a full row or a full column: `3`.

If any of these surprised you, write the heights row by row first; the histogram part is easy once the heights are right.

### The same idea elsewhere

"Fix one side, and the 2D problem becomes a 1D problem" is a pattern worth remembering. Here we fixed the bottom row and got a histogram. In other problems you fix a pair of rows and squash the columns between them into one array, or fix a left column and sweep to the right. Whenever a 2D question feels too big, try fixing one edge of the answer and ask what is left. Very often what is left is a problem from an earlier chapter.

### Interview follow-ups

- "The largest free **square**." The histogram does not give squares directly. A different idea works: `size[r][c] = 1 + min(size of the left, upper and upper-left neighbours)` for a free tile, a dynamic programming idea you will meet later.
- "Count all free rectangles." For each row and each column, count the rectangles whose bottom-right corner is there, with a stack that keeps a running sum. It is a step up from this problem.
- "Some tiles are already covered; find the largest rectangle with at most one blocked tile." Much harder; the stack alone is not enough.
- "Print where the sheet goes." When the best area improves, remember the row, `left + 1`, `j - 1` and the height.

**Reflection links a new idea to an old one: the lesson's histogram stack solved one row of bars; here every row of the terrace becomes such a row, once we fix the bottom of the rectangle and measure each column's unbroken run upwards. A 2D problem became `n` 1D problems, each solved by the same stack.**
