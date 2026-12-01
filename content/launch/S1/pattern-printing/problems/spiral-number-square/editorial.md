## Problem

**Ruksana plants tea bushes in a square plot in Munnar and numbers them in a clockwise spiral. For a size `n` (1 ≤ n ≤ 100), print the `n × n` square filled with 1 to `n^2`: start at the top-left corner, go right, then down, then left, then up, and keep turning inwards. Separate the numbers by single spaces, with no alignment. Use no array.**

```text
Input:  3
Output: 1 2 3
        8 9 4
        7 6 5
```

With an array this is a walk: fill the cells one by one and turn at the walls. Without one, we must print row 1 first, and row 1 already needs numbers like 4 at its end. So we turn the walk around and ask the question from the last 2 problems: **what number sits in cell `(i, j)`?** The answer is a formula in 3 steps.

## Understand The Problem

**Input.** One whole number `n`. It is already read for you.

- How many numbers? `n^2`, each from 1 to `n^2` exactly once.
- Where do they start? 1 is in the top-left corner, and 2 is to its right.
- Which way does the spiral turn? Clockwise: right along the top, down the right side, left along the bottom, up the left side, then into the next ring.
- Where does it end? `n^2` is in the centre for odd `n`. For even `n` it is just below and left of the middle, like 16 for `n = 4`.
- Are the columns lined up? No. Write each number as it is, with one space between 2 numbers.

**Output.** `n` rows of `n` numbers.

> **Note:** The spiral is made of rings, like `concentric-number-square`. The outer ring is filled first, all the way round, then the next ring, and so on. That fact is the key to the formula.

## Coming Up With The Solution

**Step 1: the ring.** Cell `(i, j)` is on ring `k = min(i, j, n + 1 − i, n + 1 − j)`, exactly as in the ring square. Ring `k` runs from row and column `lo = k` to row and column `hi = n + 1 − k`.

**Step 2: where the ring starts.** Ring `k` is the border of a square of side `m = n − 2(k − 1)`. Every ring outside it is already full. Those outer rings hold all cells of the big square except the inner square of side `m`, which is `n^2 − m^2` cells. So ring `k` starts with the number `s = n^2 − m^2 + 1`, at its top-left corner `(lo, lo)`.

**Step 3: the place on the ring.** The ring has 4 sides of `m − 1` steps each, because the corners are shared. Walk them in order:

| side | cells | value |
|---|---|---|
| top, going right | `i = lo` | `s + (j − lo)` |
| right, going down | `j = hi` | `s + (m − 1) + (i − lo)` |
| bottom, going left | `i = hi` | `s + 2(m − 1) + (hi − j)` |
| left, going up | `j = lo` | `s + 3(m − 1) + (hi − i)` |

Test the sides in exactly this order. A corner belongs to 2 sides, and the first test that matches gives it the right number.

Check on `n = 4`. Ring 1 has `m = 4` and `s = 1`: the top is 1 to 4, the right side is 5 to 7, the bottom is 8 to 10, and the left side is 11 and 12. Ring 2 has `m = 2` and `s = 16 − 4 + 1 = 13`: the top is 13 and 14, cell `(3, 3)` is 15, and cell `(3, 2)` is 16.

**Example 1:** `n = 3` gives `1 2 3`, `8 9 4`, `7 6 5`

Why this example? It is the first sample. The centre is a ring with `m = 1`, and the top formula gives `s = 9 − 1 + 1 = 9` there.

**Example 2:** `n = 5` gives a second ring that starts at 17

Why this example? It is the second sample. It checks `s = 25 − 9 + 1 = 17`, so the ring start is not off by one.

**Example 3:** `n = 2` gives `1 2` and `4 3`

Why this example? Its bottom row runs right to left. A program that counts the bottom side left to right prints `3 4` here.

**Example 4:** `n = 4` gives the picture from the statement

Why this example? It has 2 full rings and an even size, so 16 is not in the exact centre.

**Observations.**

- The first row is always 1 to `n`, and the last column always continues with `n + 1` to `2n − 1`.
- Ring `k` holds `m^2 − (m − 2)^2 = 4(m − 1)` numbers when `m > 1`.
- The largest number is `n^2 = 10000`, which fits easily in an `int`.

### Brute force

Walk the spiral for real on a grid. Start at the top-left corner moving right. Put the next number in each cell. When the next cell is outside the grid or already filled, turn clockwise. At the end, print the grid.

```text
READ n
grid ← n × n cells, all 0
(i, j) ← top-left corner, direction ← right
FOR v FROM 1 TO n^2:
    grid[i][j] ← v
    IF the next cell in this direction is outside or filled THEN turn clockwise
    move 1 step
PRINT the grid row by row
```

It is correct and it is how most people first think of a spiral. But it needs a grid of `n^2` cells, which is an array, and we have not met arrays yet.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        k ← min(i, j, n + 1 − i, n + 1 − j)
        lo ← k;  hi ← n + 1 − k;  m ← n − 2(k − 1)
        s ← n^2 − m^2 + 1
        IF i = lo THEN v ← s + (j − lo)
        ELSE IF j = hi THEN v ← s + (m − 1) + (i − lo)
        ELSE IF i = hi THEN v ← s + 2(m − 1) + (hi − j)
        ELSE v ← s + 3(m − 1) + (hi − i)
        PRINT v, with a space before it if j > 1
    PRINT a line break
```

**A wrong turn: the ring starts at `n^2 − m^2`.** "There are `n^2 − m^2` cells before the ring" is right, but the ring's first number is the next one. Without the `+ 1`, the top-left corner holds 0 and every number is 1 too small.

**Another wrong turn: going down first.** If you test the left side first and count down it, the spiral turns counter-clockwise. The first row is then 1, 8, 7 for `n = 3` instead of 1, 2, 3. The statement says right first.

> **Note:** The bottom and left sides count **backwards**: `hi − j` and `hi − i`. On the bottom the spiral moves left, so the values grow as `j` gets smaller.

## Writing The Solution

Check these before you submit:

- Is `k` the minimum of the 4 distances, with `n + 1 − i` and `n + 1 − j`?
- Is `m = n − 2(k − 1)` and `s = n^2 − m^2 + 1`?
- Are the sides tested in the order top, right, bottom, left?
- Do the bottom and left sides count backwards?
- Is there one space between 2 numbers, and no padding?
- For `n = 2`, do you print `1 2` and `4 3`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 3`.

[[visual:spiral-dry-run]]

| cell | k | m | s | side | value |
|---|---|---|---|---|---|
| (1, 3) | 1 | 3 | 1 | top | 1 + 2 = 3 |
| (2, 3) | 1 | 3 | 1 | right | 1 + 2 + 1 = 4 |
| (3, 1) | 1 | 3 | 1 | bottom | 1 + 4 + 2 = 7 |
| (2, 1) | 1 | 3 | 1 | left | 1 + 6 + 1 = 8 |
| (2, 2) | 2 | 1 | 9 | top | 9 + 0 = 9 |

Every cell takes the same few steps, so the rows come out in order, top to bottom.

**What is the time complexity?** Each of the `n^2` cells needs a fixed number of steps, so it is O(n^2). The brute force is also O(n^2), but it uses O(n^2) memory for the grid.

**What is the space complexity?** O(1) extra: the formula needs only a few numbers per cell.

> **Note:** This is the deepest pattern idea of the chapter. When a picture is easy to **walk** but hard to print row by row, find a formula for each cell instead. Count what comes before, then add the position.

**Common mistakes.**

- Forgetting the `+ 1` in `s`, so the spiral starts at 0.
- Counting the bottom side left to right.
- Testing the sides in a different order, so a corner gets the number of the wrong side.
- A counter-clockwise spiral, from walking down the left side first.
- Lining the numbers up with extra spaces.

**Related problems.** `concentric-number-square` gives the ring number `k` used in step 1. `hollow-diamond-outline` also treats corners and tips with care. `zigzag-wave-stars` is the other stretch problem: there the column decides the row.

**Interview follow-up.** How would you print the spiral that starts in the centre and grows outwards, so that `n^2` is at the top-left? Each cell then holds `n^2 + 1 − v`, where `v` is its number in this problem. The direction of the walk also flips, which is a good check of your understanding.

**Find the ring `k`, start it at `s = n^2 − m^2 + 1`, and add the cell's place on the ring, side by side in the order top, right, bottom, left.**
