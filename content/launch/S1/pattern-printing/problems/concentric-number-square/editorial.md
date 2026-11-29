## Problem

**Kanmani maps the stone steps of a temple tank in Thanjavur. For a size `n` (1 ≤ n ≤ 100), print an `n × n` square. The cell in row `i` and column `j` holds its ring number, `min(i, j, n + 1 − i, n + 1 − j)`. Separate the numbers in a row by single spaces.**

```text
Input:  4
Output: 1 1 1 1
        1 2 2 1
        1 2 2 1
        1 1 1 1
```

Up to now, a row was made of runs: some spaces, then some stars. Here no run works, because the numbers rise and fall inside each row. Instead, every cell gets its own small formula. That is a new and very useful way to think about patterns.

## Understand The Problem

**Input.** One whole number `n`. It is already read for you.

- How big is the output? `n` rows, each with `n` numbers.
- What is a ring? The outer border of the square is ring 1. Take it away, and the border of what is left is ring 2, and so on to the centre.
- What is the biggest number? The centre ring. For `n = 5` it is 3; for `n = 4` it is 2. In general it is `(n + 1) / 2`, rounded down.
- Is there any padding? No. A number like 12 is written as it is, with one space before the next number. The columns do not line up once numbers have 2 digits.
- What does `n = 1` give? The single number `1`.

**Output.** The `n` rows, top to bottom.

> **Note:** Print a space **between** 2 numbers, not after every number. The safe habit: before each number except the first in a row, print one space.

## Coming Up With The Solution

How far is cell `(i, j)` from each of the 4 sides? Count it so that a cell on a side has distance 1.

- From the top: `i`. Row 1 gives 1.
- From the left: `j`. Column 1 gives 1.
- From the bottom: `n + 1 − i`. Row `n` gives `n + 1 − n = 1`.
- From the right: `n + 1 − j`. Column `n` gives 1.

The ring of a cell is decided by the **nearest** side. A cell in ring 2 is 2 steps from its nearest side, even if it is far from the others. So the ring is the smallest of the 4 distances.

Here is the work for row 2 of `n = 5`:

| j | top `i` | left `j` | bottom | right | min |
|---|---|---|---|---|---|
| 1 | 2 | 1 | 4 | 5 | 1 |
| 2 | 2 | 2 | 4 | 4 | 2 |
| 3 | 2 | 3 | 4 | 3 | 2 |
| 4 | 2 | 4 | 4 | 2 | 2 |
| 5 | 2 | 5 | 4 | 1 | 1 |

So row 2 is `1 2 2 2 1`.

**Example 1:** `n = 4` gives the square above, with 2s in the middle

Why this example? It is the first sample. With an even `n` the centre ring is a 2 × 2 block, not a single cell.

**Example 2:** `n = 7` has 4 rings, and its centre is one cell holding 4

Why this example? It is the second sample. An odd `n` has a single centre, and you can see all 4 rings at once.

**Example 3:** `n = 1` gives `1`

Why this example? The only cell is ring 1. A formula with `n − i` gives `1 − 1 = 0` here, which shows the off-by-one at once.

**Example 4:** `n = 19` has a 10 in the centre

Why this example? It is the first size with a 2-digit number. The row just gets longer; no spaces are added for alignment.

**Observations.**

- The square has 4 mirror lines: the middle column, the middle row and both diagonals.
- Row `i` and row `n + 1 − i` are the same, and so are column `j` and column `n + 1 − j`.
- Ring `k` is the border of a square with side `n − 2(k − 1)`. You will use this fact in `spiral-number-square`.

### Brute force

Peel the square like an onion. For each cell, start at ring `k = 1`. While the cell is not on the border of ring `k`, step inwards with `k = k + 1`. The cell is on the border of ring `k` when `i = k`, `j = k`, `i = n + 1 − k` or `j = n + 1 − k`.

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        k ← 1
        WHILE NOT (i = k OR j = k OR i = n + 1 − k OR j = n + 1 − k):
            k ← k + 1
        PRINT k, with a space before it if j > 1
    PRINT a line break
```

It is right, and it follows the idea of rings very literally. But it needs a third loop, up to `n / 2` steps for each cell.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        k ← min(i, j, n + 1 − i, n + 1 − j)
        PRINT k, with a space before it if j > 1
    PRINT a line break
```

**A wrong turn: `max` instead of `min`.** "The ring is decided by the distances" can tempt you to take the biggest one. Then the corners get `n`, the largest number, and the picture is upside down. Remember: one near side is enough to put a cell on the outer ring.

**Another wrong turn: `n − i` for the bottom.** The distance from row `i` to the bottom edge feels like `n − i`. But then the bottom row has distance 0, and the whole last row and last column print 0. Test your formula on the edge: row `n` must give 1.

> **Note:** In C, write the minimum as 3 `if` checks: start with `k = i`, then make `k` smaller if `j`, `n + 1 − i` or `n + 1 − j` is smaller. In C++ and Java, nest `min` inside `min`.

## Writing The Solution

Check these before you submit:

- Is the bottom distance `n + 1 − i`, and the right distance `n + 1 − j`?
- Do you take the **minimum** of the 4 distances?
- Is there exactly one space between 2 numbers, and none at the start of a row?
- Are 2-digit numbers printed as they are, with no padding?
- For `n = 1`, do you print `1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 4`.

[[visual:concentric-dry-run]]

| i | j = 1 | j = 2 | j = 3 | j = 4 | row printed |
|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | `1 1 1 1` |
| 2 | 1 | 2 | 2 | 1 | `1 2 2 1` |
| 3 | 1 | 2 | 2 | 1 | `1 2 2 1` |
| 4 | 1 | 1 | 1 | 1 | `1 1 1 1` |

For cell `(3, 2)`: top 3, left 2, bottom 2, right 3, so the ring is 2.

**What is the time complexity?** There are `n^2` cells and each one takes a fixed amount of work, so it is O(n^2). The brute force can take up to `n / 2` steps per cell, so it is O(n^3) in the worst case.

**What is the space complexity?** O(1) extra when you print as you go.

> **Note:** "One formula per cell" is a powerful tool. Whenever a pattern is hard to describe as runs, ask instead: what does cell `(i, j)` hold? Then 2 nested loops do the rest.

**Common mistakes.**

- `max` instead of `min`.
- `n − i` instead of `n + 1 − i`, which prints 0 on the bottom row.
- No space between 2 numbers, so `1 1 1` becomes `111`.
- Padding 1-digit numbers to line them up. The statement asks for single spaces only.

**Related problems.** `spiral-number-square` starts from this same ring number and builds a full spiral on it. `hollow-diamond-outline` measures a distance from the middle row instead of from the sides. `butterfly-wings` has 2 mirror lines, while this square has 4.

**Interview follow-up.** How would you print the same square but with the centre ring as 1 and the outer ring as the biggest number? Let `m` be the centre ring, `(n + 1) / 2` rounded down. Then print `m + 1 − k` instead of `k`.

**For every cell, take the smallest of its 4 distances `i`, `j`, `n + 1 − i` and `n + 1 − j`, and print the numbers with one space between them.**
