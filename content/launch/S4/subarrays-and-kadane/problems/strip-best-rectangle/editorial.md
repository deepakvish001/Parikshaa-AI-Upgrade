## Problem

**Given a map of `n` rows and `m` columns of plots, where each plot has a profit `a[i][j]` that can be negative, print the largest total of a block: a rectangle of plots from row `r1` to `r2` and column `c1` to `c2`, with at least 1 plot.**

```
Input:
3 4
2 -1 -4 3
-3 4 2 -1
1 3 -2 -5

Output:
7
```

The best block is rows 2 to 3 and column 2: `4 + 3 = 7`. Rows 2 to 3 with columns 2 to 3 give `4 + 2 + 3 - 2 = 7` as well, so 2 blocks tie, and we print the total only. No block of 1 row does better than `4 + 2 = 6`, and no block that uses all 3 rows does better than 6 either.

## Understand The Problem

Let's not jump to code. This problem looks like a new kind of problem, a grid problem, but it is the **best stretch of a row**, the Kadane problem of this chapter, in a disguise. To see the disguise we first have to be very clear about what a block is and what we add up.

Let's break the statement into its key parts.

- **The map** is a grid of numbers with `n` rows and `m` columns. Rows run from top to bottom, columns from left to right.
- **A block** is chosen by 4 numbers: a top row `r1`, a bottom row `r2`, a left column `c1` and a right column `c2`. It holds every plot `(i, j)` with `r1 ≤ i ≤ r2` and `c1 ≤ j ≤ c2`. It is a full rectangle: no holes, no skipped rows, no skipped columns.
- **The profit of a block** is the sum of all its plots. Negative plots pull it down.
- **A block has at least 1 plot.** This is important: the empty block with total 0 is not allowed. If every plot loses money, the answer is negative.
- **We print 1 number**, the largest profit. Not the corners of the block.

> **Note:** In an interview, ask 2 questions before anything else: "Can the values be negative?" and "Must the block be non-empty?". With only positive values the answer is the whole map, and with an empty block allowed the answer is never below 0. Both answers change the solution.

The shape of the solution, before we know it:

```
read n, m and the map -> look at blocks in some clever order -> keep the best total -> print it
```

### Questions about the input

- How many rows? **From 1 to 100.**
- How many columns? **From 1 to 2000.** So the map is a long, narrow strip: many more columns than rows.
- How big is a plot? **From -10^9 to 10^9.** It can be 0, positive or negative.
- Can the map be 1 plot? **Yes,** `n = m = 1`. Then the answer is that plot.
- Can the map be 1 row or 1 column? **Yes.** Then it is a plain 1-row problem.

### Questions about the output

- How many numbers? **1.**
- Can it be negative? **Yes,** when every plot is negative. Then it is the largest single plot.
- Can it be 0? **Yes,** for example when every plot is 0, or when the best block adds up to 0.
- How big can it get? A block has at most `100 · 2000 = 2 · 10^5` plots, each up to `10^9`, so a total can reach `2 · 10^14` in size. An `int` holds only up to `2,147,483,647`, about `2.1 · 10^9`. **3 plots of `10^9` already pass it.** So every total must be 64-bit: `long long` in C++, `long` in Java.

Now we know exactly what we are looking for. Let's find a way to find it.

## Coming Up With The Solution

Let's look at a few small maps by hand.

**Example 1:** Sample 1, the 3 × 4 map above → `7`.

**Why this example?** It is small enough to hold in your head, and it has positive and negative plots mixed. The best block uses 2 of the 3 rows: it is not 1 row and it is not the full height. Any idea that only looks at single rows, or only at all rows together, fails here.

**Example 2:** Sample 2, the map `-5 -2 -8` over `-3 -6 -4` → `-2`.

**Why this example?** Every plot loses money. Each extra plot in a block can only lower its total, so the best block is the single plot with the smallest loss, `-2`. A solution that starts its best at 0 prints 0 here, which is not the total of any block.

**Example 3:** Sample 3, the 4 × 5 map → `11`, from rows 1 to 3 and columns 2 to 4.

**Why this example?** The best block touches neither the bottom row nor the left and right edges. Its column totals over rows 1 to 3 are `4, 1, 6`, and the middle column total 1 is small but still positive, so the best block crosses it. The best single row gives 8 and the full height gives 6.

**Example 4:** A map of 1 row, `2 -3 4 -1 2 -5` → `5`.

**Why this example?** With 1 row, a block is just a stretch of consecutive columns, and the problem is exactly the plain best-stretch problem of this chapter: `4 - 1 + 2 = 5`. Whatever we build for grids must give this answer when `n = 1`.

Now let's work Example 1 slowly, starting from the very first block. A block is fixed by its rows and its columns. Let's fix the rows first and look at what is left.

- **Rows 1 to 1.** The block is a stretch of row 1: `2 -1 -4 3`. The best stretch is `3` (column 4 alone), because `2` and `2 - 1 = 1` are smaller.
- **Rows 1 to 2.** Now every block covers 2 rows, so a column contributes both its plots. Add each column over the 2 rows: `2 + (-3) = -1`, `-1 + 4 = 3`, `-4 + 2 = -2`, `3 + (-1) = 2`. A block with rows 1 to 2 and columns `c1` to `c2` has the total of these column totals from `c1` to `c2`. The best stretch of `-1 3 -2 2` is `3` (column 2 alone, or columns 2 to 4: `3 - 2 + 2 = 3`).
- **Rows 1 to 3.** Add row 3 to the column totals: `-1 + 1 = 0`, `3 + 3 = 6`, `-2 + (-2) = -4`, `2 + (-5) = -3`. The best stretch of `0 6 -4 -3` is `6`.
- **Rows 2 to 2.** Row 2 alone: `-3 4 2 -1`. The best stretch is `4 + 2 = 6`.
- **Rows 2 to 3.** Column totals `-3 + 1 = -2`, `4 + 3 = 7`, `2 + (-2) = 0`, `-1 + (-5) = -6`. The best stretch of `-2 7 0 -6` is `7`.
- **Rows 3 to 3.** Row 3 alone: `1 3 -2 -5`. The best stretch is `1 + 3 = 4`.

There are only 6 ways to pick the rows of a block in a 3-row map, and we have seen every one. The largest of `3, 3, 6, 6, 7, 4` is **7**, the answer.

Observations:

- **Once the rows are fixed, the block is a stretch.** With rows `r1..r2` fixed, a block is decided by its columns only, and its total is the sum of the column totals `col[c1] + ... + col[c2]`, where `col[j] = a[r1][j] + ... + a[r2][j]`.
- **So every row pair is a 1-row problem.** And the best stretch of 1 row is exactly what Kadane finds in 1 pass.
- **The column totals grow by 1 row at a time.** Going from rows `r1..r2` to rows `r1..r2 + 1` adds row `r2 + 1` to every `col[j]`. We never rebuild them from scratch.
- **The number of row pairs is small.** With `n ≤ 100` there are at most `100 · 101 / 2 = 5050` pairs.
- **The best can be negative.** Example 2 says the best must start below every possible total, not at 0.

**A wrong turn first.** Kadane is often written as "keep a running total; if it drops below 0, reset it to 0; the answer is the largest running total seen", with the best started at 0. On Example 2 every column total is negative, every running total is reset to 0 at once, and the program prints `0`. **But this gives the wrong answer!** The answer is `-2`. Printing 0 means "pluck an empty block", and the statement forbids that. **Lesson: when the answer must have at least 1 element, start the best at the smallest value (`LLONG_MIN`, `Long.MIN_VALUE`), and let every stretch have at least 1 element.** The safe form of the step is "start fresh at `col[j]` when the run so far is not positive, else extend": `cur = (cur > 0) ? cur + col[j] : col[j]`.

**A second wrong turn.** Someone thinks: "a block is either 1 row, or it is easier to take all rows". So they run Kadane on each row alone, and once on the column totals of all `n` rows. On Example 1 the single rows give `3`, `6`, `4` and all 3 rows give `6`, so the program prints `6`. **But this gives the wrong answer!** The answer is `7`, from rows 2 to 3. **Lesson: a block's rows are any range `r1..r2`, not only the extremes. All `n(n + 1)/2` row ranges must be tried, and the trick is to make each one cheap.**

### Brute force

The plainest correct idea: try every block. Pick `r1 ≤ r2` and `c1 ≤ c2`, add up the plots, keep the largest.

Adding a block cell by cell costs up to `n · m` steps, which is far too slow. A 2D prefix table from the previous chapter makes each block O(1): let `P[i][j]` be the total of rows `1..i` and columns `1..j`, with row 0 and column 0 filled with zeros. Then

```
block(r1, c1, r2, c2) = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
```

and the brute force is 4 loops:

```
best = smallest value
for r1 = 1..n:
  for r2 = r1..n:
    for c1 = 1..m:
      for c2 = c1..m:
        best = max(best, block(r1, c1, r2, c2))
print best
```

It is clearly correct: it looks at every block once. It is a fine checker for small maps.

How slow is it? The number of row pairs is `n(n + 1)/2 = 5050` for `n = 100`. The number of column pairs is `m(m + 1)/2 = 2,001,000` for `m = 2000`. Every pair of row pairs and column pairs is a block, so that is about `5050 · 2 · 10^6 ≈ 10^10` blocks. Even at 4 lookups per block and a billion simple steps per second, that is more than 10 seconds. On our largest tests the C++ version runs for close to 7 seconds against a 1 second limit.

Where is the waste? Look at all the blocks with the same rows `r1..r2`. The brute force tries all `2 · 10^6` column pairs for them. But we already know that, with the rows fixed, the best column range is a 1-row best-stretch question, and Kadane answers that in `m = 2000` steps, not `2 · 10^6`.

### Optimal

Do Kadane once for every pair of rows, and build the column totals for that pair in O(m) from the previous pair.

**Step 1: fix the top row.** For each `top` from 1 to `n`, start a fresh array `col` of `m` zeros.

**Step 2: move the bottom row down.** For each `bot` from `top` to `n`, add row `bot` into the column totals: `col[j] += a[bot][j]` for every column `j`. Now `col[j] = a[top][j] + ... + a[bot][j]`.

**Step 3: Kadane on `col`.** Every block with rows `top..bot` is a stretch of `col`. Find the best stretch in 1 pass:

```
cur = 0, here = smallest value
for j = 1..m:
    cur = (cur > 0) ? cur + col[j] : col[j]   // extend, or start fresh at column j
    here = max(here, cur)
```

`cur` is the best total of a stretch that ends exactly at column `j`. If the best stretch ending at `j - 1` has a positive total, it helps, so we extend it. If its total is 0 or negative, it can only hurt, so we start fresh at `j`. `here` is the best of all of them.

**Step 4: keep the best.** `best = max(best, here)`, with `best` started at the smallest value.

Let's run it on Example 1 as a table. Each line is 1 pair of rows, its column totals, and what Kadane finds.

| rows | col | Kadane | best so far |
|---|---|---|---|
| 1 to 1 | 2 -1 -4 3 | 3 | 3 |
| 1 to 2 | -1 3 -2 2 | 3 | 3 |
| 1 to 3 | 0 6 -4 -3 | 6 | 6 |
| 2 to 2 | -3 4 2 -1 | 6 | 6 |
| 2 to 3 | -2 7 0 -6 | 7 | 7 |
| 3 to 3 | 1 3 -2 -5 | 4 | 7 |

It matches the hand run, and the answer is 7. Look at the line "1 to 3": the first column total is `0`. Kadane sets `cur = 0` there, and at column 2 the run so far is not positive, so it starts fresh at `6`. Starting fresh or extending a run of 0 gives the same total; the rule "extend only when `cur > 0`" is simply the tidier choice.

Now Example 2, `-5 -2 -8` over `-3 -6 -4`. Rows 1 to 1 give Kadane `-2`: `cur` is `-5`, then starts fresh at `-2`, then starts fresh at `-8`, and the best of them is `-2`. Rows 1 to 2 have column totals `-8 -8 -12`, Kadane `-8`. Rows 2 to 2 give `-3`. The best is `-2`. Because `here` and `best` start at the smallest value, a negative answer comes out right with no special case.

**Why is it correct?** Every block has some top row `r1` and some bottom row `r2`. When the loops reach `top = r1` and `bot = r2`, `col` holds exactly the column totals of those rows, and the block's total is `col[c1] + ... + col[c2]`. Kadane returns the largest total of any stretch of `col`, so it returns at least the total of this block. And everything Kadane returns is the total of a real block, rows `top..bot` with some columns. So the largest value ever returned is the largest block total.

**Complexity boxes.** The brute force is O(n² · m²). Where can we save? Sorting has nothing to offer: a block needs neighbouring rows and columns in their place. Binary search needs something monotone, and block totals are not. What we have is a 1-row problem hidden inside, and the best 1-row method is a single O(m) pass. So the plan is "O(n²) row pairs times O(m) per pair" = O(n² · m). For `n = 100` and `m = 2000` that is `5050 · 2000 ≈ 10^7` steps for the column updates and as many for Kadane, about 1000 times fewer than the brute force.

**Which side to fix?** We fixed the 2 rows and ran Kadane along the columns. We could also fix 2 columns and run Kadane down the rows: that costs `m(m + 1)/2 · n ≈ 2 · 10^8` steps here, 20 times more. **Always fix the pair on the shorter side.** If a problem allows `n` to be the long side, swap the roles of rows and columns first (transpose the map in your head, or in memory).

> **Note:** The rows `top..bot` and Kadane over columns do not have to be the only order. Any order that visits every row pair once with correct column totals works. But "fix `top`, grow `bot`" is the one that makes each new `col` cost only O(m): 1 row added, nothing removed.

**C++.**

```cpp
long long bestRun(const vector<long long>& col) {
    long long cur = 0, here = LLONG_MIN;
    for (size_t j = 0; j < col.size(); j++) {
        cur = (cur > 0) ? cur + col[j] : col[j];
        here = std::max(here, cur);
    }
    return here;
}
// in main, after reading a[n][m]:
long long best = LLONG_MIN;
for (int top = 0; top < n; top++) {
    vector<long long> col(m, 0);
    for (int bot = top; bot < n; bot++) {
        for (int j = 0; j < m; j++) col[j] += a[bot][j];
        long long here = bestRun(col);
        if (here > best) best = here;
    }
}
```

The code is 0-based: row 1 of the statement is `a[0]`. `col` is a fresh vector of zeros for each `top`, so the totals of the old top row never leak in. `LLONG_MIN` comes from `<climits>` (included by `<bits/stdc++.h>`), and `std::max` keeps clear of any name of our own.

**Java.**

```java
static long bestRun(long[] col) {
    long cur = 0, here = Long.MIN_VALUE;
    for (int j = 0; j < col.length; j++) {
        cur = (cur > 0) ? cur + col[j] : col[j];
        here = Math.max(here, cur);
    }
    return here;
}
// in main, after reading a[n][m]:
long best = Long.MIN_VALUE;
for (int top = 0; top < n; top++) {
    long[] col = new long[m];
    for (int bot = top; bot < n; bot++) {
        for (int j = 0; j < m; j++) col[j] += a[bot][j];
        long here = bestRun(col);
        if (here > best) best = here;
    }
}
```

`new long[m]` starts filled with zeros, so each top row gets clean column totals. The map itself is `long[][]` too, so `col[j] += a[bot][j]` never mixes `int` and `long`. In Java an `int` overflow does not crash: it wraps around and quietly prints a wrong number, which is why the type must be right from the start.

## Writing The Solution

If the table above is clear, the code is short. Sanity checks first:

- Is `col` reset to zeros for every new `top`, and not for every `bot`?
- Does each `bot` add exactly 1 row, row `bot`, into `col`?
- Does Kadane start `here` at the smallest value and take at least 1 column?
- Is the step "extend when `cur > 0`, else start fresh at `col[j]`"?
- Is `best` started at the smallest value, not 0, and updated after every pair?
- Are the map, `col`, `cur`, `here` and `best` all 64-bit?
- Do the loops fix the pair of rows (the short side, `n ≤ 100`) and run Kadane along the columns?

**About the input size.** The largest map has `2 · 10^5` plots, close to 900 KB of input in our tests. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is a single number, so printing is not a concern.

**About Python.** About `10^7` Kadane steps is a lot for a plain Python loop: written as 2 nested `for` loops it takes several seconds. The Python reference keeps the same idea but lets built-in functions do the inner loops: `map(add, col, a[bot])` adds a row into the column totals, and `accumulate` runs the Kadane step with a small `lambda` that extends or starts fresh. `max` of those running totals is Kadane's answer. This runs in about 1.2 seconds on the largest test.

**Test it against the brute force.** A stress test is the quickest way to trust this: random maps with `n, m ≤ 6`, values in `-9..9`, the fast solution against the 4-loop brute force, stop at the first difference. It finds the "best = 0" bug as soon as a map is all negative (add a mode that makes such maps), and it finds the "only single rows or full height" bug within a few tries, because many small maps have their best block in the middle rows. It will not find the `int` overflow, because small values give small totals; that needs a test with plots near `10^9` on purpose, which is why the hidden tests have them.

[[code-tabs]]

The C++ and Java code match step by step: read the map, then for each top row build the column totals 1 row at a time and run Kadane on them. The C version fuses the 2 inner loops into 1: it adds the row into `col[j]` and does the Kadane step on `col[j]` in the same pass, which saves a second walk over the columns. JavaScript keeps `col` in a `Float64Array`: every total is below `2 · 10^14` in size, far under `2^53`, so a plain Number holds it exactly.

## Testing / Reflection

Let's run the code on Sample 1. We watch the column totals for each pair of rows, Kadane's answer for that pair, and the best so far.

[[visual:tea-block-dry-run]]

The 6 row pairs give `3, 3, 6, 6, 7, 4`. The best is updated 3 times, to `3`, then `6`, then `7`, and `7` is printed.

**Time complexity:** `n(n + 1)/2` row pairs, and O(m) work for each (1 row added into `col`, 1 Kadane pass), so O(n² · m) in all. For `n = 100` and `m = 2000` that is about `10^7` steps, against about `10^10` for the brute force.

**Space complexity:** O(n · m) to store the map, plus O(m) for `col`.

Interesting observations:

- **A 2D problem became many 1D problems.** Fixing 2 rows squashes every block with those rows into a stretch of 1 row of column totals. This "fix 2 boundaries, squash, solve 1D" trick comes back in many grid problems.
- **Kadane's rule did not change.** Extend while the run is positive, start fresh otherwise, and never let the best start at 0. It runs on column totals instead of plots, that is all.
- **The column totals are themselves running totals.** Growing `bot` by 1 adds 1 row, exactly like a prefix sum adds 1 element. The previous chapter's idea and this chapter's idea work together.
- **The short side decides the speed.** Fixing the 2 rows costs `n² · m / 2`; fixing 2 columns would cost `m² · n / 2`. With a strip of 100 × 2000 that is a factor of 20.
- **Ties do not matter.** Several blocks can share the best total, as in Sample 1. Only the total is printed, so no tie rule is needed.

How we tested it:

- The 4-loop brute force with a 2D prefix table checked every small map.
- Maps where every plot is negative, and every plot is `-10^9`, catch the best started at 0.
- Maps with a planted good block that is at least 2 rows tall and leaves out the top and bottom rows catch "only single rows" and "only the full height".
- A map with 1 strong row and a stronger 2-row block elsewhere catches the single-row idea too.
- Plots near `10^9`, and a map where every plot is `10^9` (the answer is `7 · 10^13`), catch an `int` total.
- Maps of 1 row, 1 column and 1 plot check the smallest shapes.
- 100 × 2000 maps catch the O(n² · m²) brute force: it runs for about 7 seconds.

Common mistakes:

- Starting the best at 0, or resetting the run to 0 and never taking a negative stretch.
- Trying only blocks of 1 row, or only blocks of all rows.
- Forgetting to reset `col` for a new top row, so old rows stay inside the totals.
- Resetting `col` for every bottom row, so a block is always just 1 row.
- Keeping the totals in `int`.
- Fixing the long side: 2 columns and Kadane down 100 rows is 20 times slower here.

Related problems in this chapter: `repeated-tape-best-sum` (Kadane on a pattern repeated many times), `circular-ring-best-sum` (the best stretch when the row wraps around), and `two-disjoint-best-stretches` (2 stretches instead of 1). The earlier problem `best-square-plot` asks for the best square of a fixed size, which a 2D prefix table answers directly.

Interview follow-ups:

- **Can you also print the block?** Track in Kadane where the current run started (it moves to `j` each time we start fresh) and where `here` was set. Keep `top`, `bot`, that start column and that end column when `best` improves.
- **What if `n` and `m` can both be 2000?** Then O(n² · m) is about `4 · 10^9` steps, too slow for 1 second. No simple method does much better for the general problem; in an interview, say so and ask whether the values have a special shape (for example all positive, where the whole map wins at once).
- **What if the block must be a square?** Then the sides are tied together. Use a 2D prefix table and try each top-left corner with each size, or, for a fixed size `k`, every `k × k` square in O(1) each.
- **What if the map wraps around left to right, like a band around a hill?** Fix the rows as before, and run the circular version of Kadane on `col`: the best of the plain stretch and the total minus the worst stretch.
- **What if the total must stay at most some limit `K`?** Kadane no longer works, because "extend while positive" ignores the limit. For each row pair, take prefix sums of `col` and, for each prefix, find the smallest earlier prefix that is at least `prefix - K` with a sorted set. That is O(n² · m log m).

**Revision card:** fix `top`, grow `bot`, add row `bot` into `col`; Kadane on `col` with `here` and `best` from the smallest value; O(n² · m) with the short side fixed; 64-bit totals; never start at 0, never try only 1 row or all rows.

**When a grid question asks for the best rectangle, fix 2 of its edges, squash the rest into 1 row, and the 1-row tool you already know does the work.**
