## Problem

**Given a grid of `n × m` mango trees with `a[i][j]` mangoes on each, answer `q` questions. Each question names a block by its top-left tree `(r1, c1)` and its bottom-right tree `(r2, c2)`, and asks for the total number of mangoes in that block.**

```
Input:
3 4 3
2 0 5 1
3 4 1 2
6 1 0 3
1 1 3 4
2 2 3 3
1 3 2 4

Output:
28
6
9
```

The first block is the whole orchard: `8 + 10 + 10 = 28`. The second block is rows 2 to 3 and columns 2 to 3, the 4 trees `4, 1, 1, 0`, which make 6. The third block is rows 1 to 2 and columns 3 to 4, the trees `5, 1, 1, 2`, which make 9.

## Understand The Problem

Let's not jump to code. Let's first be sure what a block is and what we print.

A block is a **rectangle of trees**. It holds every tree whose row is between `r1` and `r2` and whose column is between `c1` and `c2`, **both ends included**. So the block `2 2 3 3` has `2` rows and `2` columns, 4 trees in all. A block like `3 1 3 1` has `r1 = r2` and `c1 = c2`: it is a single tree.

Rows are numbered from 1, top to bottom, and columns from 1, left to right. The first number of a pair is always the **row**, the second the **column**. When `n` and `m` are different, mixing them up gives a wrong block or reads outside the grid, so we keep the order `(row, column)` everywhere.

This is the chapter's **blank-file problem**: the starter is an empty `main`. You write everything, including the input reading. The input has 3 parts, in this order:

```
n m q            <- 1 line
a[1][1] ... a[1][m]   <- n lines, one row of the orchard each
...
r1 c1 r2 c2      <- q lines, one block each
```

The output is `q` lines, one total per block, in the order of the questions.

The shape of the solution, before we know it:

```
read the grid -> prepare something once -> for each block: total in O(1) -> print it
```

> **Note:** When you write from a blank file, write the input reading first and print what you read on a tiny case. Only then add the logic. A wrong read (rows and columns swapped, a missing line) looks exactly like a wrong formula, and it is much easier to find on its own.

### Questions about the input

- How big is the grid? **Up to `1000 × 1000`, so up to 10^6 trees.**
- How many traders? **Up to 2 · 10^5.**
- How many mangoes on 1 tree? **From 0 to 10^9.** Never negative.
- Is a block always inside the grid, with `r1 ≤ r2` and `c1 ≤ c2`? **Yes.** We never have to check or swap.
- How big can a total get? **Up to `10^6 · 10^9 = 10^15`.** That needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 trees of 10^9 make `3 · 10^9`, which is more than an `int` holds (about `2.1 · 10^9`).

### Questions about the output

- Can a total be 0? **Yes,** when every tree in the block gave nothing.
- Is there always an answer? **Yes.** A block always holds at least 1 tree.
- Do we print in the order of the questions? **Yes,** 1 line per trader.

Each short answer changes the code: the 64-bit type, the 1-based rows, the order of row and column, and the need to be fast for many blocks.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the 3 × 4 orchard above, with blocks `1 1 3 4`, `2 2 3 3` and `1 3 2 4` → `28, 6, 9`.

**Why this example?** It has a block that is the whole grid, a block in the middle that touches neither the first row nor the first column, and a block that starts in row 1. Those are the 3 kinds of blocks the formula must handle, and the middle one is where a missing term shows up.

**Example 2:** a 2 × 2 orchard with `1000000000` mangoes on every tree, blocks `1 1 2 2` and `2 1 2 2` → `4000000000, 2000000000`.

**Why this example?** It is tiny, but its first answer, `4 · 10^9`, does not fit in a 32-bit `int`. A program with an `int` table prints a strange negative number here.

**Example 3:** a 4 × 3 orchard (`1 2 3`, `4 5 6`, `7 8 9`, `1 1 1`), blocks `2 2 4 3` and `3 1 3 1` → `30, 7`.

**Why this example?** `n` and `m` are different, so swapped rows and columns give a wrong block. The second block is a single tree, the smallest block there is.

Let's start from index 0 on Example 1, with the middle block `2 2 3 3`, and add it by hand. Row 2, columns 2 to 3: `4 + 1 = 5`. Row 3, columns 2 to 3: `1 + 0 = 1`. Total `6`. That was 4 additions for a 2 × 2 block. The whole grid took 12.

Observations:

- **Adding a block by hand costs its area.** A block of `h` rows and `w` columns needs `h · w` additions.
- **Blocks overlap a lot.** Different traders ask about the same trees again and again.
- **In 1D, the prefix sum turned any range into 1 subtraction.** We want the same for a rectangle.
- **Every block is "the grid from the top-left corner" with pieces cut off.** That idea gives the formula.

### Brute force

The plain way walks over every tree of every block.

```
for each block (r1, c1, r2, c2):
    total = 0
    for i = r1 to r2:
        for j = c1 to c2:
            total = total + a[i][j]
    print total
```

It is clearly correct: it adds exactly the trees of the block, each once.

How slow is it? One block can be the whole grid, `10^6` trees. With `2 · 10^5` traders that is `2 · 10^5 · 10^6 = 2 · 10^11` additions. Even fast C++ does about `10^9` simple steps per second, so this needs minutes, and the limit is 1 second. Our tests have a `500 × 500` orchard with `3.2 · 10^4` whole-grid blocks: `8 · 10^9` additions, and the brute force in C++ runs out of time there. On small tests it is a good checker, and it is our `brute.py`.

> **Note:** When a problem has many queries, multiply: (cost of 1 query) × (number of queries). Here a cheap-looking double loop becomes `2 · 10^11`. The fix is almost always "do the work once, then answer each query fast".

### Optimal

In 1D, `pre[i]` held the sum of the first `i` items, and a range was `pre[r] - pre[l - 1]`. Let's build the 2D version. Define

```
P[i][j] = the mangoes in rows 1..i and columns 1..j
```

So `P[i][j]` is the block from the top-left corner `(1, 1)` to `(i, j)`. Row 0 and column 0 are a border of zeros: `P[0][j] = 0` and `P[i][0] = 0`, because a block with no rows or no columns is empty.

**How do we fill `P`?** Take the corner block that ends at `(i, j)`. It is the tree `a[i][j]`, plus the block above it, `P[i - 1][j]`, plus the block on its left, `P[i][j - 1]`. But those 2 blocks overlap: both hold the block `P[i - 1][j - 1]`. We added that part twice, so we subtract it once:

```
P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
```

We fill row by row, left to right, so the 3 cells we need are always ready.

**How do we answer a block?** Start from the big corner block `P[r2][c2]`. It has our block, but also extra trees above it and to its left.

- Cut the strip above: rows `1..r1 - 1`, columns `1..c2`. That is `P[r1 - 1][c2]`.
- Cut the strip on the left: rows `1..r2`, columns `1..c1 - 1`. That is `P[r2][c1 - 1]`.
- The top-left corner, rows `1..r1 - 1` and columns `1..c1 - 1`, was in **both** strips, so we cut it twice. Add it back once: `P[r1 - 1][c1 - 1]`.

```
block = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
```

This is **inclusion-exclusion**: add the whole, take away the parts, add back what was taken away twice.

Let's fill `P` for Example 1. The grid and its table (row 0 and column 0 are the zero border):

```
a:            P:
               0   0   0   0   0
2 0 5 1        0   2   2   7   8
3 4 1 2        0   5   9  15  18
6 1 0 3        0  11  16  22  28
```

Check one cell: `P[2][3] = a[2][3] + P[1][3] + P[2][2] - P[1][2] = 1 + 7 + 9 - 2 = 15`. By hand, rows 1 to 2 and columns 1 to 3 are `2 + 0 + 5 + 3 + 4 + 1 = 15`. It matches.

Now the 3 blocks:

- `1 1 3 4`: `P[3][4] - P[0][4] - P[3][0] + P[0][0] = 28 - 0 - 0 + 0 = 28`.
- `2 2 3 3`: `P[3][3] - P[1][3] - P[3][1] + P[1][1] = 22 - 7 - 11 + 2 = 6`.
- `1 3 2 4`: `P[2][4] - P[0][4] - P[2][2] + P[0][2] = 18 - 0 - 9 + 0 = 9`.

Same as by hand. Notice how the zero border makes the first block work with no special case: `r1 = 1` means we cut "row 0", which is empty.

**Why is it correct?** By the fill rule, `P[i][j]` is exactly the sum of the corner block `(1, 1)..(i, j)`; each step adds the new tree and counts the overlap once. For a query, a tree inside the block is counted once in `P[r2][c2]` and in none of the cuts. A tree above the block but not left of it is in `P[r2][c2]` and in `P[r1 - 1][c2]`: `1 - 1 = 0`. A tree left of the block but not above is in `P[r2][c2]` and `P[r2][c1 - 1]`: `1 - 1 = 0`. A tree in the top-left corner is in all 4: `1 - 1 - 1 + 1 = 0`. So only the trees of the block remain.

Now the tempting wrong turns.

The first is to **forget the add-back**. You subtract the strip above and the strip on the left, and stop. On the first block of Example 1 it still prints 28, because the corner is the empty row 0. On the third block it still prints 9, for the same reason. **But this gives the wrong answer!** On `2 2 3 3` it prints `22 - 7 - 11 = 4` instead of 6: the corner tree with 2 mangoes was cut twice. The lesson: test a block that touches **neither** the first row nor the first column. Every block that starts in row 1 or column 1 hides the bug.

The second wrong turn is an **`int` table**. Each count fits in an `int`, so `int P[1001][1001]` feels fine. On Example 2, `P[2][2]` is `4 · 10^9`, and an `int` wraps around to `-294967296`. In Java the wrap is silent; the program just prints a wrong number. In C++ it is undefined behaviour. The table must be 64-bit, and in Java the additions must happen in `long`, so read each count with `nextLong()` or store it in a `long` first.

The third is an **off-by-one**: writing `P[r1][c2]` instead of `P[r1 - 1][c2]`. That cuts row `r1` too, which belongs to the block. Say it in words: "the strip above is everything **before** row `r1`", so it ends at `r1 - 1`.

> **Note:** Each of the 4 terms has a meaning. `P[r1 - 1][c2]` is "everything above the block". `P[r2][c1 - 1]` is "everything to its left". `P[r1 - 1][c1 - 1]` is "the corner, above and to the left". If you can say each term in words, you will not swap or shift them.

**C++: `(n + 1) × (m + 1)` table of `long long`, 1-based.**

```cpp
vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
for (int k = 0; k < q; k++) {
    int r1, c1, r2, c2;
    cin >> r1 >> c1 >> r2 >> c2;
    long long total = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
    cout << total << "\n";
}
```

Because the table has `n + 1` rows and `m + 1` columns, `r1 - 1 = 0` and `c1 - 1 = 0` are real cells, the zero border. Nothing goes out of range. With up to `2 · 10^5` lines to print, use `"\n"` and not `endl`, which flushes every line.

**Java: the same with `long[][]`.**

```java
long[][] P = new long[n + 1][m + 1];
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
StringBuilder out = new StringBuilder();
for (int k = 0; k < q; k++) {
    int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
    long total = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
    out.append(total).append('\n');
}
System.out.print(out);
```

A new `long[][]` in Java is full of 0, so the border needs no extra code. Collect the answers in a `StringBuilder` and print once; 2 · 10^5 separate `println` calls are slow.

Since you start from a blank file, the input reading matters too. The input can hold `10^6` numbers. In C++, `ios::sync_with_stdio(false); cin.tie(nullptr);` makes `cin` fast enough. In Java, `Scanner` is too slow for this much input; use a `BufferedReader` with a `StringTokenizer`, as our `In` reader does. In Python, read everything at once with `sys.stdin.buffer.read().split()` and walk through the tokens with an index.

## Writing The Solution

If the formula is clear, the code is short. Sanity checks first:

- Does the input reading take `n m q`, then `n` rows of `m` numbers, then `q` lines of 4?
- Is `P` 64-bit, with `n + 1` rows and `m + 1` columns, and row 0 and column 0 all 0?
- Does the fill use all 4 terms, with `- P[i - 1][j - 1]`?
- Does the query use `r1 - 1` and `c1 - 1`, and `+ P[r1 - 1][c1 - 1]` at the end?
- Is the first index always the row and the second the column?
- Is the output collected and printed once?

[[code-tabs]]

All 5 programs build the table in 1 pass and answer each block with 4 lookups. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to `2^53`, about `9 · 10^15`, so totals up to `10^15` are safe; the JavaScript program keeps `P` in one flat `Float64Array` of `(n + 1) · (m + 1)` cells, where `P[i][j]` sits at `i · (m + 1) + j`. The C program needs no `a` at all: it reads each count and puts it straight into `P[i][j]`, since the fill only needs the cell it has just read.

## Testing / Reflection

Let's run the code on Example 1 and watch the table fill and each block become 4 lookups.

[[visual:orchard-dry-run]]

The last cells of the 3 rows are 8, 18 and 28: the mangoes in the top 1, 2 and 3 rows. Then the 3 blocks give `28 - 0 - 0 + 0`, `22 - 7 - 11 + 2` and `18 - 0 - 9 + 0`.

**Time complexity:** O(n · m + q). Filling the table is 1 step per tree, up to `10^6`, and each block is 4 lookups, up to `8 · 10^5` in all. Against `2 · 10^11` for the brute force, that is about 10^5 times less work.

**Space complexity:** O(n · m) for the table, `10^6` cells of 8 bytes, 8 MB. That is well under 256 MB. You can even skip storing `a`, as the C program does.

Interesting observations:

- **A 2D prefix table is "corner blocks".** Every cell answers "how much from the top-left corner to here".
- **Building and querying both use inclusion-exclusion.** The fill adds 2 blocks and subtracts their overlap; the query subtracts 2 strips and adds back their overlap.
- **The zero border removes special cases.** A block that starts in row 1 or column 1 needs no `if`.
- **The add-back bug hides on edge blocks.** Only a block with `r1 > 1` and `c1 > 1` reveals it.
- **Small counts can still make big totals.** 4 values of 10^9 already break an `int`.

How we tested it:

- The brute force, adding every tree of every block, checked every small test.
- Blocks with `r1 > 1` and `c1 > 1` catch the missing `+ P[r1 - 1][c1 - 1]`.
- Orchards full of 10^9, with whole-grid blocks, give totals up to `6.25 · 10^13` and catch an `int` table.
- Single rows, single columns and grids with `n` not equal to `m` catch swapped rows and columns.
- Blocks that touch the last row or the last column check that the table reaches `P[n][m]`.
- A `500 × 500` orchard with `3.2 · 10^4` whole-grid blocks makes the per-block loop do `8 · 10^9` additions.

Common mistakes:

- Forgetting `+ P[r1 - 1][c1 - 1]`.
- Using `P[r1][c2]` or `P[r2][c1]` instead of `r1 - 1` and `c1 - 1`.
- An `int` table, or `int` additions before storing into `long`.
- A table of size `n × m` instead of `(n + 1) × (m + 1)`, so `P[0][...]` is out of range or the border is missing.
- Swapping row and column when `n` and `m` differ.
- Printing with `endl` or `println` per line and running slow on output.

Related problems in this chapter: `hall-seat-count` (the same table, but counting free seats from a map of `.` and `#`), `best-square-plot` (the same block formula, used to compare every `k × k` square), and `updates-then-range-queries` (first change the grid with a difference array, then ask rectangle sums).

Interview follow-ups:

- **What if a tree's count changes between questions?** The table must then be rebuilt, O(n · m) per change. With many changes and questions mixed, a 2D Fenwick tree gives O(log n · log m) for both, which comes later in the course.
- **What if all changes come first and all questions after?** Use a 2D difference array for the changes, turn it into the grid with one prefix pass, then build `P`. That is `updates-then-range-queries`.
- **What if memory is tight and `n · m` is huge?** Answer the questions offline, sorted by row, and keep only one row of `P` at a time plus the totals you need.
- **How would you find the average mangoes per tree in a block?** The total from `P`, divided by `(r2 - r1 + 1) · (c2 - c1 + 1)` trees.
- **What about 3D, say a stack of grids?** The same idea: `P[i][j][k]` with 8 terms by inclusion-exclusion, and a box is 8 lookups.

**Revision card:** `P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]`, border row 0 and column 0 = 0; block = `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`; O(n · m + q), 64-bit.

**A rectangle is a corner block with 2 strips cut off and 1 corner put back: build the corner blocks once, and every question becomes 4 lookups.**
