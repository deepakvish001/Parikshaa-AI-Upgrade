## Problem

**Given a hall map of `n` rows and `m` columns, where `.` is a free seat and `#` a taken one, answer `q` requests. Each request names a block by its front-left seat `(r1, c1)` and its back-right seat `(r2, c2)`, and asks how many free seats the block has.**

```
Input:
3 5 3
.#..#
##.#.
..#..
1 1 3 5
2 2 3 4
1 3 2 3

Output:
9
3
2
```

The rows have 3, 2 and 4 free seats, so the whole hall has 9. The block rows 2 to 3, columns 2 to 4 is `#.#` over `.#.`, which has `1 + 2 = 3` free seats. The block rows 1 to 2, column 3 is `.` over `.`, so 2.

## Understand The Problem

Let's not jump to code. Let's first be sure what is counted and how the map is read.

A block is a **rectangle of seats**: every seat in rows `r1` to `r2` and in columns `c1` to `c2`, **both ends included**. We count only the seats that are `.`, the free ones. A `#` adds nothing.

The map arrives as **strings**, 1 line per row, with no spaces. Line `i` is row `i`, and character `j` of that line is column `j`. Most languages index a string from 0, so the seat in row `i`, column `j` (both 1-based) is character `j - 1` of line `i`. Keep that shift in one place, where you read the seat, and use 1-based rows and columns everywhere else.

The first number of a pair is always the **row**, the second the **column**. Our hall can be wide (`n < m`) or tall (`n > m`), and Example 2 is tall: 4 rows, 2 columns. If the code mixes them up, it counts the wrong seats, or reads past the edge of the hall.

The shape of the solution, before we know it:

```
read the map -> turn each seat into 1 (free) or 0 (taken) -> prepare once -> each block in O(1) -> print
```

> **Note:** "Count the things that satisfy X in a range" is a sum in disguise. Give each item a 1 if it satisfies X and a 0 if not, and the count is the sum of those 0s and 1s. Every prefix sum trick now works for counting.

### Questions about the input

- How big is the hall? **Up to `1000 × 1000`, so up to 10^6 seats.**
- How many requests? **Up to 10^5.**
- Which characters can appear? **Only `.` and `#`,** exactly `m` of them per line.
- What does a line look like? **`m` characters glued together, like `.#..#`.** You read it as one string, not as `m` separate tokens.
- Is every block inside the hall, with `r1 ≤ r2` and `c1 ≤ c2`? **Yes.**
- Do we need 64 bits? **No.** A count is at most `10^6`, far below the `int` limit of about `2.1 · 10^9`.

### Questions about the output

- Can an answer be 0? **Yes,** when every seat in the block is taken.
- Is there always an answer? **Yes.** A block holds at least 1 seat.
- One line per request, in order? **Yes.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the 3 × 5 hall above, blocks `1 1 3 5`, `2 2 3 4` and `1 3 2 3` → `9, 3, 2`.

**Why this example?** The second block starts in row 2, so a formula that cuts row `r1` by mistake loses the free seat of row 2 and prints 2 instead of 3. The third block is 1 column wide, the thinnest block that is not a single seat.

**Example 2:** a tall hall of 4 rows and 2 columns (`..`, `#.`, `.#`, `..`), blocks `2 1 4 2` and `1 2 1 2` → `4, 1`.

**Why this example?** `n = 4` and `m = 2` are different. A program that swaps rows and columns looks up "row 2, column 4", a seat that does not exist. The second block is a single seat.

**Example 3:** a hall `###` over `#.#`, blocks `1 1 2 3` and `1 1 1 3` → `1, 0`.

**Why this example?** Almost every seat is taken. The answers are small, and the second one is 0. A program that counts `#` instead of `.` prints 5 and 3, which shows the mix-up at once.

Let's start from index 0 on Example 1, with the block `2 2 3 4`, and count by hand. Row 2 is `##.#.`; its columns 2 to 4 are `#.#`, 1 free seat. Row 3 is `..#..`; its columns 2 to 4 are `.#.`, 2 free seats. Total 3. That was 6 seats to look at for a 2 × 3 block.

Observations:

- **Counting by hand costs the area of the block.** `h` rows of `w` seats means `h · w` looks.
- **A count is a sum of 0s and 1s.** Free is 1, taken is 0.
- **So the 2D prefix table from the lesson answers each block in 4 lookups.**
- **The only new part is the conversion** from a character to a number, and it must turn `.` into 1, not `#`.

### Brute force

The plain way looks at every seat of every block.

```
for each block (r1, c1, r2, c2):
    free = 0
    for i = r1 to r2:
        for j = c1 to c2:
            if map[i][j] is '.': free = free + 1
    print free
```

It is clearly correct: every seat of the block is looked at once, and only `.` is counted.

How slow is it? A block can be the whole hall, `10^6` seats, and there can be `10^5` requests: `10^5 · 10^6 = 10^11` looks. At about `10^9` simple steps per second that is around 100 seconds. On our small tests it is the checker, `brute.py`.

### Better

A first improvement uses only the 1D tool. For each row, build its own prefix count: `R[i][j]` = the free seats in row `i`, columns 1 to `j`. Then one row of a block is `R[i][c2] - R[i][c1 - 1]`, a single subtraction, and a block is the sum of that over its rows:

```
free = 0
for i = r1 to r2:
    free = free + R[i][c2] - R[i][c1 - 1]
```

Each request now costs `r2 - r1 + 1` steps, at most `n = 1000`. For `10^5` requests that is up to `10^8` steps. That is a big step down from `10^11`, and in C++ it would even pass. But it still walks over the rows one by one, and in Python `10^8` steps take far too long. The rows are the part we still add again and again. So let's also stack the rows: a prefix over rows of the row prefixes is exactly the 2D table.

### Optimal

Turn the hall into numbers: `seat(i, j) = 1` if the seat is `.`, else `0`. Then define

```
P[i][j] = the free seats in rows 1..i and columns 1..j
```

with row 0 and column 0 all 0. It fills exactly like any 2D prefix table:

```
P[i][j] = seat(i, j) + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
```

The block above `(i, j)` plus the block on its left count their overlap, `P[i - 1][j - 1]`, twice, so we subtract it once.

A request is the big corner block, minus everything above row `r1`, minus everything left of column `c1`, plus the corner that was taken away twice:

```
free = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
```

Let's fill `P` for Example 1. Under each seat is its 0/1 value, then the table:

```
map:     0/1:         P:
                      0  0  0  0  0  0
.#..#    1 0 1 1 0    0  1  1  2  3  3
##.#.    0 0 1 0 1    0  1  1  3  4  5
..#..    1 1 0 1 1    0  2  3  5  7  9
```

Check one cell: `P[2][3] = 1 + P[1][3] + P[2][2] - P[1][2] = 1 + 2 + 1 - 1 = 3`. By hand, rows 1 to 2 and columns 1 to 3 are `.#.` and `##.`, 3 free seats. It matches.

Now the 3 blocks:

- `1 1 3 5`: `P[3][5] - P[0][5] - P[3][0] + P[0][0] = 9 - 0 - 0 + 0 = 9`.
- `2 2 3 4`: `P[3][4] - P[1][4] - P[3][1] + P[1][1] = 7 - 3 - 2 + 1 = 3`.
- `1 3 2 3`: `P[2][3] - P[0][3] - P[2][2] + P[0][2] = 3 - 0 - 1 + 0 = 2`.

The same as by hand.

**Why is it correct?** `P[i][j]` sums the 0/1 values of the corner block `(1, 1)..(i, j)`, so it is the number of free seats there. In a request, a seat inside the block is counted once by `P[r2][c2]` and by none of the cuts. A seat above the block (rows before `r1`) is in `P[r2][c2]` and in `P[r1 - 1][c2]`, so it cancels. A seat left of the block cancels the same way with `P[r2][c1 - 1]`. A seat above and to the left is in all 4 terms: `1 - 1 - 1 + 1 = 0`. Only the block's own seats remain, and each adds its 0 or 1.

Now the tempting wrong turns.

The first is the **off-by-one on `r1`**. "Cut the rows above the block" turns into `P[r1][c2]` in the code, because `r1` is the number we were given. That cuts row `r1` too, and row `r1` is inside the block. On `2 2 3 4` it prints `7 - 4 - 2 + 1 = 2` instead of 3: the free seat in row 2, column 3 was cut. **But even a block that starts in row 1 goes wrong!** `P[1][...]` is not 0, so the whole hall comes out as `9 - 3 = 6`. The bug hides only when row `r1` of the block has no free seats. **The rows above row `r1` end at `r1 - 1`.** Say it out loud each time, for the row and for the column.

The second is **counting the wrong character**. It is easy to write `== '#'` when you think "a mark on the map". The table is then perfect, but it counts taken seats. On Example 3 it prints 5 and 3. The lesson: test a case where the two counts are very different, so the mix-up cannot hide.

The third is **rows and columns swapped**. Some people read a pair as `(x, y)`, with `x` going right, so `x` is the column. Then the code asks for `P[c2][r2]`. On a square hall this counts the mirror image of the block, which is usually a different number. On a hall with `n ≠ m` it can ask for a row that does not exist. The fix is one rule, kept everywhere: **first index row, second index column**, in the map, in `P`, and in the request.

> **Note:** A good habit for grids: name your loop variables `i` for the row and `j` for the column, always, and read every pair as `(row, column)`. When the names never change meaning, swapped indexes stand out when you read the code.

**C++: map as `vector<string>`, `P` as `(n + 1) × (m + 1)` ints.**

```cpp
vector<string> hall(n);
for (auto& row : hall) cin >> row;
vector<vector<int>> P(n + 1, vector<int>(m + 1, 0));
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++) {
        int seat = hall[i - 1][j - 1] == '.' ? 1 : 0;
        P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
    }
// for each request:
int free = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
```

`cin >> row` reads one whole line of the map, because the map has no spaces. `hall[i - 1][j - 1]` is the only place where the 0-based string meets the 1-based grid.

**Java: `String[]` and `int[][]`.**

```java
String[] hall = new String[n];
for (int i = 0; i < n; i++) hall[i] = in.next();
int[][] P = new int[n + 1][m + 1];
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++) {
        int seat = hall[i - 1].charAt(j - 1) == '.' ? 1 : 0;
        P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
    }
// for each request:
int free = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
```

`in.next()` returns the next word, and a map line is one word. `int` is enough because no count passes `10^6`.

## Writing The Solution

If the formula is clear, this part is short. Sanity checks first:

- Is each map line read as one string of `m` characters?
- Does `.` become 1 and `#` become 0?
- Is `P` of size `(n + 1) × (m + 1)` with a zero border?
- Is the seat in row `i`, column `j` read as character `j - 1` of line `i - 1` (0-based)?
- Does the request use `r1 - 1` and `c1 - 1`, never `r1` or `c1` alone?
- Is the first index always the row?

[[code-tabs]]

All 5 programs convert each seat to 0 or 1 while filling the table, then answer every request with 4 lookups. They collect the output and print it once, since there can be `10^5` lines. The JavaScript program keeps `P` in a flat `Int32Array`, where `P[i][j]` sits at `i · (m + 1) + j`. The C program reads each map line with `scanf("%1001s")` into a buffer of 1002 bytes, enough for 1000 characters and the closing `\0`.

## Testing / Reflection

Let's run the code on Example 1 and watch the table fill row by row, then each request become 4 lookups.

[[visual:hall-dry-run]]

The last cells of the 3 rows are 3, 5 and 9: the free seats in the front 1, 2 and 3 rows. Then the blocks give `9 - 0 - 0 + 0 = 9`, `7 - 3 - 2 + 1 = 3` and `3 - 0 - 1 + 0 = 2`.

**Time complexity:** O(n · m + q). Building the table is 1 step per seat, up to `10^6`, and each request is 4 lookups, up to `4 · 10^5`. The brute force needs up to `10^11`.

**Space complexity:** O(n · m): the map and the table, about `10^6` characters and `10^6` ints, around 5 MB.

A quick sanity check on any output: an answer can never be larger than the area of its block, `(r2 - r1 + 1) · (c2 - c1 + 1)`, and never negative. If your program prints a negative count, or more free seats than the block has, the formula has a wrong sign or a wrong index. On Example 1 the areas are 15, 6 and 2, and the answers 9, 3 and 2 fit inside them.

Interesting observations:

- **Counting is summing 0s and 1s.** Once you see that, every prefix sum tool works for counts.
- **The conversion is the only new code.** The table and the formula are the same as for mango counts or rupees.
- **`r1 - 1` and `c1 - 1` are where the "above" and "left" parts end.** They are the most common place for a slip.
- **Rows first, columns second.** A hall with `n ≠ m` is the test that catches a swap.
- **No 64 bits needed.** The largest possible count, `10^6`, fits easily in an `int`.

How we tested it:

- The brute force, counting every seat of every block, checked every small test.
- Blocks whose first row is the only one with free seats catch `P[r1][...]` instead of `P[r1 - 1][...]`.
- Halls with mostly free or mostly taken seats catch counting `#`.
- Halls of 1 row, 1 column, and wide and tall halls catch swapped rows and columns.
- A square hall where a block and its mirror image have different counts catches a swap even when `n = m`.
- Single-seat blocks, and blocks on the last row and column, check the edges of the table.
- Halls of up to `6.4 · 10^5` seats with `10^4` requests, and a 1-seat hall with `10^5` requests, check the speed.

Common mistakes:

- `P[r1][c2]` or `P[r2][c1]` instead of the `- 1` versions.
- Counting `#` instead of `.`.
- Looking up `P[c][r]`, or reading the map column by column.
- Reading a map line character by character with spaces in mind, when it has none.
- Forgetting that the string is 0-based: `row[j]` instead of `row[j - 1]` for column `j`.

Related problems in this chapter: `orchard-rectangle-mangoes` (the same table on numbers up to 10^9, where 64 bits matter), `best-square-plot` (the block formula used to compare every `k × k` square), and `carpet-layers-grid` (build the grid first with a 2D difference array, then count).

Interview follow-ups:

- **What if the centre head wants a block with at least `x` free seats, of fixed size `h × w`?** Slide over every top-left corner and check each block in O(1); that is `O(n · m)` in all.
- **What if seats get taken between requests?** Each change shifts many cells of `P`. With many changes, a 2D Fenwick tree handles both in O(log n · log m).
- **What if you need the largest all-free square?** That is a different tool, a DP on the grid, but the table can check any one square in O(1), so a binary search on the side length also works.
- **What if there are 3 kinds of seat, say free, taken and broken?** Keep one table per kind, or one table for the kind you count.
- **What if each request asks for the free seats of a whole row band, rows `r1` to `r2`, with every column?** Then `c1 = 1` and `c2 = m`, and the formula becomes `P[r2][m] - P[r1 - 1][m]`, a plain 1D prefix over the row totals.
- **What if the map is huge but has only a few free seats?** Store the free seats as points and count points in a rectangle with sorting and a Fenwick tree, offline.

**Revision card:** seat = 1 for `.`, 0 for `#`; `P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]`; block = `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`; O(n · m + q).

**To count things in a rectangle, give each thing a 1 and everything else a 0, and the 2D prefix table counts any block in 4 lookups.**
