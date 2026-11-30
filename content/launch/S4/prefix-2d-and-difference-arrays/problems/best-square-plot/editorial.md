## Problem

**Given an `n × m` field of plots with a profit `a[i][j]` on each (some can be negative), and a size `k`, find the `k × k` square with the largest total. Print the total and the row and column of its top-left plot. On a tie, print the smallest row, and then the smallest column.**

```
Input:
3 4 2
1 -2 3 0
4 5 -1 2
-3 2 6 1

Output:
12 2 2
```

There are 6 squares of `2 × 2`. With their top-left plots in row 1 they total 8, 5 and 4; in row 2 they total 8, 12 and 8. The best is the square at row 2, column 2: `5 + (-1) + 2 + 6 = 12`.

## Understand The Problem

Let's not jump to code. Let's first pin down what a square is and how many there are.

A square is **exactly `k` rows by `k` columns of plots**. We name it by its top-left plot `(r, c)`. It covers rows `r` to `r + k - 1` and columns `c` to `c + k - 1`. Its bottom row `r + k - 1` must exist, so `r + k - 1 ≤ n`, that is `r ≤ n - k + 1`. In the same way `c ≤ m - k + 1`. So:

- the top-left row `r` runs over **`1, 2, ..., n - k + 1`**,
- the top-left column `c` runs over **`1, 2, ..., m - k + 1`**,
- and there are **`(n - k + 1) · (m - k + 1)` squares**.

With `n = 3`, `m = 4` and `k = 2` that is `2 · 3 = 6`, as in the example. Check the ends: with `k = 1` every plot is its own square, `n · m` of them. With `k = n = m` there is exactly 1 square, the whole field. Both ends of the formula check out.

Now the details that decide the output:

- **Profits can be negative.** In a dry year every square can lose money. Then the answer is a negative total, the least bad one.
- **Ties go to the smallest row, then the smallest column.** Of 2 squares with the same total, the one higher up wins; if they are on the same row, the one further left wins.
- **Rows and columns are numbered from 1.** We print 1-based positions.
- **We print 3 numbers:** the total, then `r`, then `c`.

The shape of the solution, before we know it:

```
read the field -> for every top-left (r, c): total of its k x k square -> keep the best (tie rule) -> print
```

> **Note:** Count the squares for `k = 1` and for `k = n = m` before you write a loop. If your bounds give `n · m` and 1, they are almost surely right. This 10-second check catches most window off-by-ones in 1D and in 2D.

### Questions about the input

- How big is the field? **Up to `1000 × 1000`.**
- How big is the square? **From 1 to `min(n, m)`.** It always fits at least once.
- How big is a profit? **From -10^9 to 10^9.**
- How big can a total get? **Up to `10^6 · 10^9 = 10^15` in size.** That needs 64 bits. Even a `2 × 2` square of 10^9 makes `4 · 10^9`, past the `int` limit.

### Questions about the output

- Is there always an answer? **Yes,** because `k ≤ n` and `k ≤ m`.
- Can the answer be negative? **Yes.**
- Can 2 outputs be right? **No.** The tie rule picks one square.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the `3 × 4` field above, `k = 2` → `12 2 2`.

**Why this example?** It mixes gains and losses, the best square is not in the first row, and 3 other squares tie at 8, which is not the best. It is small enough to check every square by hand.

**Example 2:** `n = 2, m = 3, k = 2`, rows `-5 -1 -4` and `-6 -3 -2` → `-10 1 2`.

**Why this example?** Every plot loses money. The 2 squares total -15 and -10. The answer is -10, a negative number. A program that starts its best at 0 prints `0 1 1` here, a total that no square has.

**Example 3:** `n = 3, m = 3, k = 2`, rows `0 0 5`, `0 0 5`, `5 5 0` → `10 1 2`.

**Why this example?** 3 squares tie at 10: `(1, 2)`, `(2, 1)` and `(2, 2)`. The rule wants the smallest row first, so `(1, 2)` wins, even though `(2, 1)` has the smaller column. A loop that goes column by column would meet `(2, 1)` first and print the wrong corner.

Let's start from index 0 on Example 1 and add each square by hand:

- `(1, 1)`: `1 + (-2) + 4 + 5 = 8`.
- `(1, 2)`: `-2 + 3 + 5 + (-1) = 5`.
- `(1, 3)`: `3 + 0 + (-1) + 2 = 4`.
- `(2, 1)`: `4 + 5 + (-3) + 2 = 8`.
- `(2, 2)`: `5 + (-1) + 2 + 6 = 12`.
- `(2, 3)`: `-1 + 2 + 6 + 1 = 8`.

The largest is 12, at `(2, 2)`. That is the brute force in words.

Observations:

- **There are `(n - k + 1) · (m - k + 1)` squares,** and the best can be any of them.
- **The total of a square is a rectangle sum.** The 2D prefix table gives any rectangle in 4 lookups.
- **Neighbouring squares share most of their plots.** `(1, 1)` and `(1, 2)` share a whole column. Adding them again wastes work.
- **The best must start from a real square,** not from 0.
- **The visiting order decides ties.** Rows outside, columns inside, and a strict `>` give "smallest row, then smallest column".

### Brute force

The plain way adds each square from scratch.

```
best = total of the square at (1, 1), br = 1, bc = 1
for r = 1 to n - k + 1:
    for c = 1 to m - k + 1:
        total = 0
        for i = r to r + k - 1:
            for j = c to c + k - 1:
                total = total + a[i][j]
        if total > best: best = total, br = r, bc = c
print best, br, bc
```

It is correct: every square is checked, rows go in order, and inside a row the columns go in order, so the first square with the best total is the one with the smallest row, then column.

How slow is it? There are `(n - k + 1) · (m - k + 1)` squares of `k²` plots. That product depends on `k`. For `k = 1` it is `n · m`, small. For `k = n = m` it is `n²`, 1 big square. The worst is in between, near `k = n / 2`: for `n = m = 1000` and `k = 500` that is `501 · 501 · 250000`, about **6 · 10^10 additions**. Our tests use a `600 × 700` field with `k = 320`: `281 · 381 · 102400`, about `1.1 · 10^10` additions, and the brute force in C++ runs out of time there. On small tests it is a fine checker, our `brute.py`.

> **Note:** When the cost is a product like `(n - k + 1)² · k²`, the slowest case is a middle `k`, not the largest one. Always try a middle value when you estimate, and when you build tests.

### Better

The 1D tool already helps. Keep a prefix sum of each row: `R[i][j]` = the plots of row `i`, columns 1 to `j`. Then one row of a square is `R[i][c + k - 1] - R[i][c - 1]`, 1 subtraction, and the square is the sum of `k` such rows. A square now costs `k` steps instead of `k²`, and the whole search is about `n · m · k`. For `n = m = 1000` and `k = 500` that is up to about `1.25 · 10^8`, which C++ can do, but it still adds `k` row pieces for every square. We are one step away: stack the rows too.

### Optimal

The 2D prefix table removes the last loop. Define `P[i][j]` = the total of rows `1..i` and columns `1..j`, with row 0 and column 0 equal to 0:

```
P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
```

A square with top-left `(r, c)` is the rectangle from `(r, c)` to `(r2, c2)` with `r2 = r + k - 1` and `c2 = c + k - 1`. Its total is the block formula:

```
total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1]
```

The big corner block, minus everything above row `r`, minus everything left of column `c`, plus the corner that was cut twice. 4 lookups per square, after 1 pass to build `P`.

Let's fill `P` for Example 1:

```
a:              P:
                 0   0   0   0   0
 1 -2  3  0      0   1  -1   2   2
 4  5 -1  2      0   5   8  10  12
-3  2  6  1      0   2   7  15  18
```

Check one cell: `P[2][3] = a[2][3] + P[1][3] + P[2][2] - P[1][2] = -1 + 2 + 8 - (-1) = 10`. By hand, rows 1 to 2 and columns 1 to 3 are `1 - 2 + 3 + 4 + 5 - 1 = 10`. It matches.

Now the 6 squares:

- `(1, 1)`: `P[2][2] - P[0][2] - P[2][0] + P[0][0] = 8 - 0 - 0 + 0 = 8`. Best 8 at `(1, 1)`.
- `(1, 2)`: `P[2][3] - P[0][3] - P[2][1] + P[0][1] = 10 - 0 - 5 + 0 = 5`.
- `(1, 3)`: `P[2][4] - P[0][4] - P[2][2] + P[0][2] = 12 - 0 - 8 + 0 = 4`.
- `(2, 1)`: `P[3][2] - P[1][2] - P[3][0] + P[1][0] = 7 - (-1) - 0 + 0 = 8`. Equal, not larger: the best stays at `(1, 1)`.
- `(2, 2)`: `P[3][3] - P[1][3] - P[3][1] + P[1][1] = 15 - 2 - 2 + 1 = 12`. Larger: best 12 at `(2, 2)`.
- `(2, 3)`: `P[3][4] - P[1][4] - P[3][2] + P[1][2] = 18 - 2 - 7 + (-1) = 8`.

We print `12 2 2`. The 6 totals are the same as by hand.

**Why is it correct?** For each valid `(r, c)` the formula gives exactly the sum of its `k × k` plots, by the block rule. The 2 loops visit every valid `(r, c)` once, in order of rows, and inside each row in order of columns. `best` always holds the largest total seen so far, and since it changes only on a strictly larger total, `(br, bc)` is the first square in that order with the best total: the smallest row, and in that row the smallest column.

Now the tempting wrong turns.

The first is **`best = 0`**. On Example 1 it still prints `12 2 2`. **But this gives the wrong answer!** On Example 2 no square reaches 0, so the program prints `0 1 1`, a square total that does not exist. Start the best at a real square, the one at `(1, 1)`, or at a value below every possible total, like `LLONG_MIN`.

The second is **the loop bound**. In 0-based code the corners are `0..n - k` and `0..m - k`, and `r < n - k` stops 1 short. It never tries the last row of corners, nor the last column of corners. So on a field where the best square touches the bottom edge or the right edge, it picks a worse one. With `k = n`, the loop `r < 0` never runs, and the program prints whatever `best` started as. Check with `k = n = m`: exactly 1 square must be tried.

The third is **`>=` instead of `>`**. Then every later square with an equal total takes over, and on Example 3 the program prints `10 2 2`, the last tied square, instead of `10 1 2`. The operator carries the tie rule, together with the loop order.

> **Note:** "Smallest row, then smallest column" is the order in which a row-by-row double loop meets the squares. If a tie rule matches your loop order, a strict `>` gives it for free. If it did not (say "smallest column first"), you would swap the loops or compare the positions too.

**C++: `(n + 1) × (m + 1)` table of `long long`, 1-based.**

```cpp
vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
long long best = P[k][k];
int br = 1, bc = 1;
for (int r = 1; r <= n - k + 1; r++)
    for (int c = 1; c <= m - k + 1; c++) {
        int r2 = r + k - 1, c2 = c + k - 1;
        long long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
        if (total > best) { best = total; br = r; bc = c; }
    }
cout << best << " " << br << " " << bc << "\n";
```

`P[k][k]` is the square at `(1, 1)`: rows 1 to `k` and columns 1 to `k`, with nothing to cut. At the last corner, `r2 = n` and `c2 = m`, the last cell of the table, so nothing goes out of range.

**Java: the same with `long[][]`.**

```java
long[][] P = new long[n + 1][m + 1];
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
long best = P[k][k];
int br = 1, bc = 1;
for (int r = 1; r <= n - k + 1; r++)
    for (int c = 1; c <= m - k + 1; c++) {
        int r2 = r + k - 1, c2 = c + k - 1;
        long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
        if (total > best) { best = total; br = r; bc = c; }
    }
System.out.println(best + " " + br + " " + bc);
```

Read the profits with `in.nextLong()` into a `long[][]`, so every addition happens in 64 bits.

## Writing The Solution

Sanity checks first:

- Is `P` 64-bit, `(n + 1) × (m + 1)`, with a zero border?
- Does `r` run to `n - k + 1` and `c` to `m - k + 1`, both included?
- Is `r2 = r + k - 1`, not `r + k`?
- Does `best` start at the square `(1, 1)`, not at 0?
- Are rows the outer loop and columns the inner one, with a strict `>`?
- Are the printed row and column 1-based?

[[code-tabs]]

All 5 programs build `P` in 1 pass, take the square at `(1, 1)` as the starting best, then check every corner with 4 lookups and replace the best only on a strictly larger total. C++, Java and C use 64-bit integers; JavaScript numbers are exact up to `2^53`, about `9 · 10^15`, so totals up to `10^15` in size are safe. The C program reads each value straight into `P[i][j]`, so it needs no separate array for the field.

## Testing / Reflection

Let's run the code on Example 1 and watch the table fill, then each square become 4 lookups.

[[visual:square-dry-run]]

The rows of `P` end in 2, 12 and 18. The 6 squares give 8, 5, 4, 8, 12 and 8. The best moves only once, from 8 to 12, at `(2, 2)`. The tie at 8 on `(2, 1)` does not move it.

**Time complexity:** O(n · m). Building `P` is 1 step per plot, and the search does 4 lookups per corner, at most `n · m` corners. For `10^6` plots that is a few million steps, against about `6 · 10^10` for the brute force at `k = n / 2`.

**Space complexity:** O(n · m) for the table, `10^6` values of 8 bytes, 8 MB.

Interesting observations:

- **A fixed-size square is a rectangle sum.** The 1D "window of length `k`" becomes a 2D "square of side `k`", and the same prefix idea answers it.
- **The brute force is slowest at a middle `k`.** `(n - k + 1)² · k²` peaks near `k = n / 2`.
- **The starting best must be real.** With negative profits, 0 is a fake total.
- **Ties live in the loop order and the operator.** Rows outside, columns inside, strict `>`.
- **`k = n = m` is the bound test.** Exactly 1 square must be tried.

How we tested it:

- The brute force, adding every square cell by cell, checked every small test.
- Fields where every plot loses money catch `best = 0`.
- Fields where the bottom-right square is the only best one, and fields with `k = n`, catch loops that stop 1 short.
- All-zero fields, repeated patterns and Example 3 have many ties and catch `>=` and a column-first loop.
- Fields full of 10^9 make totals far past 2^31.
- A `600 × 700` field with `k = 320` makes the cell-by-cell brute force do about `1.1 · 10^10` additions.

Common mistakes:

- Starting the best at 0.
- Corner loops that stop at `n - k` in 1-based code, or at `n - k - 1` in 0-based code.
- `r2 = r + k` instead of `r + k - 1`.
- `>=`, or columns as the outer loop, which breaks the tie rule.
- Printing a 0-based row or column.
- Keeping `P` in an `int`.

Related problems in this chapter: `orchard-rectangle-mangoes` (the same block formula for many given rectangles), `hall-seat-count` (counting with a 0/1 grid), and `remove-one-booking-max-free` (difference arrays, then a best choice over all options).

Interview follow-ups:

- **What if the plot must be `h × w`, not square?** The same loops with `r2 = r + h - 1` and `c2 = c + w - 1`; nothing else changes.
- **What if you want the largest square of any size whose total is at most a budget `B`, with all profits positive?** For a fixed corner, the total grows with the side, so binary search the side with the table, or move a pointer.
- **What if you want the best rectangle of any shape?** That is a harder problem: fix the top and bottom rows, squash the columns into 1 array of column sums, and run the 1D best-subarray scan. About O(n² · m).
- **What if you need the best 2 squares that do not overlap?** Precompute, for every row, the best square fully above it and fully below it, then try each split.
- **What if memory is tight?** Keep only the last `k + 1` rows of `P`, because a square only needs rows `r - 1` and `r + k - 1`.

**Revision card:** `P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]`; square `(r, c)` = `P[r + k - 1][c + k - 1] - P[r - 1][c + k - 1] - P[r + k - 1][c - 1] + P[r - 1][c - 1]`; `r` 1..`n - k + 1`, `c` 1..`m - k + 1`; best starts at `(1, 1)`; strict `>`; O(n · m), 64-bit.

**A fixed-size square is just another rectangle: build the 2D prefix table once, check the bounds with `k = 1` and `k = n`, and let the loop order and a strict `>` carry the tie rule.**
