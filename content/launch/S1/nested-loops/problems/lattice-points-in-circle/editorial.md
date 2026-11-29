## Problem

**A round wall of radius `r` (0 ≤ r ≤ 2000) stands around the point `(0, 0)`. Count the grid points `(x, y)` with whole `x` and `y` and `x² + y² ≤ r²`, which are the points inside the wall or on it.**

```text
Input:  2
Output: 13
```

The natural plan is a grid scan with 2 nested loops: `x` outside, `y` inside, one test per point. That is right, but for `r = 2000` it makes about 1.6 × 10^7 tests. This problem is about counting that work, and about removing the inner loop when the language is slow.

## Understand The Problem

**Input.** One whole number `r`, already read for you.

A point `(x, y)` is inside the wall or on it when its distance from the well is at most `r`. Squaring both sides gives the test `x² + y² ≤ r²`, with whole numbers only, so there are no square roots in the test.

- `(0, 0)` always counts. For `r = 0` it is the only point, so the answer is 1.
- Points on the wall count. For `r = 2`, `(2, 0)` has `4 + 0 = 4`, which equals `r²`.
- Points can be negative. `(−1, −1)` has `1 + 1 = 2 ≤ 4`, so it counts for `r = 2`.

**Output.** One number: the count.

> **Note:** Every point has `−r ≤ x ≤ r` and `−r ≤ y ≤ r`, because `x²` alone must be at most `r²`. So the square from `−r` to `r` holds all the points we need, and nothing outside it can count.

## Coming Up With The Solution

For `r = 2`, look at it one column at a time. In column `x`, the test is `y² ≤ r² − x²`.

- `x = 0`: `y² ≤ 4`, so `y = −2 .. 2`, which is 5 points.
- `x = ±1`: `y² ≤ 3`, so `y = −1 .. 1`, which is 3 points each.
- `x = ±2`: `y² ≤ 0`, so only `y = 0`, which is 1 point each.

That adds up to 13. Notice the shape: in each column the good points are one solid block from `−y_max` to `y_max`.

**Example 1:** `2` → `13`

Why this example? It is the first sample. It has points on the wall, `(±2, 0)` and `(0, ±2)`, so it catches `<` instead of `<=`: that gives 9.

**Example 2:** `1` → `5`

Why this example? It is the second sample. The corner `(1, 1)` has `1 + 1 = 2 > 1`, so it is outside. It shows that the square is bigger than the circle.

**Example 3:** `0` → `1`

Why this example? The loops run from 0 to 0, once each. The well is the only point, and `0 ≤ 0` is true.

**Example 4:** `5` → `81`

Why this example? Besides `(±5, 0)` and `(0, ±5)`, the points `(±3, ±4)` and `(±4, ±3)` are exactly on the wall, since `9 + 16 = 25`. So 12 points sit on the wall, and each one tests the `<=`.

| x | r² − x² | y range | Points |
|---|---|---|---|
| −2 | 0 | 0 to 0 | 1 |
| −1 | 3 | −1 to 1 | 3 |
| 0 | 4 | −2 to 2 | 5 |
| 1 | 3 | −1 to 1 | 3 |
| 2 | 0 | 0 to 0 | 1 |

**Observations.**

- The answer is close to `π × r²`, the area of the circle. For `r = 1000` it is 3141549.
- The picture is the same in all 4 quarters. Loops from 0 count only 1 quarter, and the axes are shared between quarters, so simply multiplying by 4 is also wrong.
- `r × r` is at most 4 × 10^6, and `x × x + y × y` is at most 8 × 10^6. Both fit in an `int`.

### Brute force

The plain scan: 2 nested loops over the whole square, one test per point.

```text
READ r
count ← 0
FOR x FROM −r TO r:
    FOR y FROM −r TO r:
        IF x × x + y × y ≤ r × r THEN count ← count + 1
PRINT count
```

It does `(2r + 1)²` tests, about 1.6 × 10^7 for `r = 2000`. In C, C++, Java and JavaScript that takes well under a second, so the references in those languages use it. In Python each step costs much more, so this scan is only the check there.

### Optimal

Replace the inner loop by one calculation. For column `x`, the biggest good `y` is `y_max`, the whole square root of `rest = r² − x²`. Then the column holds `2 × y_max + 1` points.

```text
READ r
count ← 0
FOR x FROM −r TO r:
    rest ← r × r − x × x
    y_max ← whole part of sqrt(rest)
    WHILE y_max × y_max > rest: y_max ← y_max − 1
    WHILE (y_max + 1) × (y_max + 1) ≤ rest: y_max ← y_max + 1
    count ← count + 2 × y_max + 1
PRINT count
```

The 2 small `while` loops fix any rounding slip in `sqrt`, so `y_max` is exact. Now there are only `2r + 1` columns, about 4001 steps. The Python reference does this.

**A wrong turn: loops from 0.** Writing `x = 0 .. r` and `y = 0 .. r` feels natural, because we usually count from 0. But it covers only the top-right quarter. For `r = 2` it prints 6.

**Another wrong turn: `<` instead of `<=`.** The story says points on the wall get a sapling. With `<`, those points are lost. The 4 points on the axes are lost for every `r ≥ 1`, and more for numbers like 5, 25 and 65.

> **Note:** Before you write 2 loops, multiply their sizes. 4001 × 4001 is 1.6 × 10^7. That is fine for C++ but heavy for Python. If the inner loop only counts a solid block, compute the block's size instead.

## Writing The Solution

Check these before you submit:

- Do both loops start at `-r` and end at `r`, with `<=`?
- Is the test `x * x + y * y <= r * r`, with `<=`?
- In the column method, is `y_max` fixed with the 2 small `while` loops?
- Does each column add `2 * y_max + 1`, not `y_max`?
- Is `count` set to 0 once, before the outer loop?
- Do `2`, `1` and `0` print `13`, `5` and `1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `2`.

[[visual:circle-dry-run]]

| Column x | row | count |
|---|---|---|
| −2 | 1 | 1 |
| −1 | 3 | 4 |
| 0 | 5 | 9 |
| 1 | 3 | 12 |
| 2 | 1 | 13 |

The program prints `13`.

**What is the time complexity?** The grid scan is O(r²): `(2r + 1)²` tests, about 1.6 × 10^7 for `r = 2000`. The column method is O(r): `2r + 1` columns, each with one square root and a fix that almost never runs.

**What is the space complexity?** O(1): just `r`, `x`, `y` or `y_max`, and `count`.

**Interesting observations.**

- The count divided by `r²` gets close to 3.14159 as `r` grows. Counting points is a slow but honest way to estimate π.
- The columns are symmetric: column `x` and column `−x` have the same size. You could count `x = 0` once and the columns `x = 1 .. r` 2 times.

**Common mistakes.**

- Loops from 0 to `r`, which count only a quarter.
- `<` instead of `<=`, which drops the points on the wall.
- Multiplying a quarter by 4, which counts the axis points 2 times.
- Adding `y_max` instead of `2 * y_max + 1` for a column.
- Trusting `sqrt` without checking `y_max * y_max <= rest`.

> **Note:** A solid block from `−k` to `k` has `2k + 1` items, not `2k`: the middle 0 counts too. This fence-post rule from the loop tracing chapter appears in many grid counts.

**Related problems.** `diagonal-sums-grid` also tests a rule for each grid point inside 2 loops. `sum-of-three-squares-ways` uses the same whole square root with `while` fixes to replace an inner loop.

**Interview follow-up.** How would you count only the points strictly inside, with `x² + y² < r²`? Use `<`, or in the column method find the biggest `y` with `y² < rest`. For `r = 2` that gives 9.

**Scan `x` and `y` from `-r` to `r` with `<=`, count the work before you write the loops, and in Python add each column's `2 * y_max + 1` at once instead of looping over `y`.**
