## Problem

**Given an `n × m` grid of daily plot rents `a[i][j]`, a square size `k` and a budget `S`, count the `k × k` squares that lie fully inside the grid and whose total rent is at most `S`.**

```
Input:
3 4 2 7
2 0 3 1
4 1 0 5
1 2 2 0

Output:
4
```

There are 6 squares of `2 × 2`. Their rents are `7, 4, 9` for the top-left plots in row 1 and `8, 5, 7` for those in row 2. The squares that cost `7, 4, 5, 7` are within the budget of 7, so the answer is 4. The 2 squares that cost exactly 7 count.

## Understand The Problem

Let's not jump to code. This is a timed checkpoint: the statement does not say which technique to use, so the first job is to read it carefully and let its words point to the tool.

The key parts, in bold:

- The input is **a grid of `n` rows and `m` columns**, 1 rent per plot. Rents are **never negative**, from 0 to `10^9`.
- We look at **every `k × k` square** that fits inside the grid. A square is named by its top-left plot `(r, c)`.
- The top-left row runs from 1 to **`n - k + 1`**, and the top-left column from 1 to **`m - k + 1`**. That is `(n - k + 1) · (m - k + 1)` squares in all. These 2 bounds are where off-by-one mistakes live.
- The rent of a square is **the sum of its `k · k` plots**.
- We count the squares with rent **at most `S`**. "At most" means `≤`: a square that costs exactly `S` counts. This is important.
- We print **1 number**, a count. Not the squares, not the cheapest one.

> **Note:** In an interview, say the comparison out loud before writing it: "at most `S`, so `total <= S`". "Within budget", "at most" and "not more than" all mean `≤`; "under budget" or "less than" mean `<`. 1 character decides half the tests that sit exactly on the budget.

The shape of the solution, before we know it:

```
read n, m, k, S and the grid -> prepare something -> for every top-left (r, c): get the square's rent fast -> count those <= S -> print
```

We do not yet know how to "get the square's rent fast", but the input, the output and the loop over squares are clear.

### Questions about the input

- How big is the grid? **Up to 600 × 600,** so up to `3.6 · 10^5` plots.
- How big is `k`? **From 1 to `min(n, m)`.** With `k = 1` every square is 1 plot; with `k = n = m` there is only 1 square, the whole ground.
- Can a rent be 0? **Yes.** Free plots near the gate. Can it be negative? **No.**
- How big is a rent? **Up to `10^9`.** That fits in an `int` alone, but sums of many of them do not.
- How big is `S`? **From 0 to `10^18`.** That needs a 64-bit type by itself, before any sum.

### Questions about the output

- How many squares can there be? At most `600 · 600 = 3.6 · 10^5`, when `k = 1`. So the count fits in an `int`; we use a 64-bit counter anyway, it costs nothing.
- Can the answer be 0? **Yes,** when every square costs more than `S`.
- How big can a square's rent get? At most `k · k · 10^9 ≤ 600 · 600 · 10^9 = 3.6 · 10^14`. **That needs 64 bits:** `long long` in C++, `long` in Java. Even a `2 × 2` square of rents near `10^9` costs about `4 · 10^9`, already past the `int` limit of `2,147,483,647`.

The questions are short but they matter: if `S` were small or the rents were 1 digit, `int` would be enough and one of the traps below would vanish. Here it does not.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

First, the clues. The chapter is a review of array techniques, and the statement hides which one it wants. Let's read the clues.

- **"square of `k × k` plots"** and **"rent is the sum of the rents"** → every question is "the sum of a rectangle of the grid". Rectangle sums are the home of the **2D prefix table**.
- **"count the squares"**, **all** of them → we need the sum of many rectangles, and they overlap a lot. Neighbouring squares share `k · (k - 1)` plots. Re-adding shared plots is the waste a prefix table removes.
- **"rents from 0 to `10^9`"**, **"`S` up to `10^18`"** → 64-bit everywhere.
- **"at most `S`"** → `≤`, not `<`.

A sliding window could also work (slide a `k`-wide column window across each band of rows), but in 2D it is fiddly. A prefix table answers any rectangle in 4 lookups and is hard to get wrong once its formula is known. Let's check the ideas by hand.

**Example 1:** Sample 1, the `3 × 4` grid above with `k = 2` and `S = 7` → `4`.

**Why this example?** It has 6 squares, few enough to add by hand, and 2 of them cost exactly the budget, 7. It has free plots (rent 0) and squares in both rows of top-left plots, so a loop that stops 1 row or 1 column early misses some of the answer.

**Example 2:** Sample 2, `2 × 2` grid `0 3 / 0 0` with `k = 1` and `S = 0` → `3`.

**Why this example?** It is the smallest square size. With `k = 1` a square is 1 plot, and with a budget of 0 only free plots fit. It checks that the top-left range is `1..n` and `1..m` when `k = 1`, and that a rent of 0 is "at most 0".

**Example 3:** Sample 3, `2 × 3` grid `5 1 4 / 2 3 6` with `k = 2` and `S = 10` → `0`.

**Why this example?** Here `k = n`, so there is only 1 row of top-left plots, and no square fits: the answer is 0. A solution that prints nothing, or starts its count at 1, fails it.

**Example 4:** a `3 × 3` grid where every rent is `10^9`, `k = 2`, `S = 3999999999` → `0`.

**Why this example?** Every square costs `4 · 10^9`, just 1 above the budget. In 32 bits, `4 · 10^9` wraps around to `-294967296`, which is far below the budget, so an `int` solution counts all 4 squares. This example has no visible trick; only the type is wrong.

Let's pick Example 1 for the hand run: it has an answer that is neither 0 nor everything, ties on the budget, and is small enough to keep in our head.

**The plain idea, from the first square.** For each top-left plot, add the 4 plots of its square and compare with 7.

- `(1, 1)`: rows 1 to 2, columns 1 to 2: `2 + 0 + 4 + 1 = 7`. `7 ≤ 7`, count 1.
- `(1, 2)`: `0 + 3 + 1 + 0 = 4`. `4 ≤ 7`, count 2.
- `(1, 3)`: `3 + 1 + 0 + 5 = 9`. `9 > 7`, no.
- `(2, 1)`: `4 + 1 + 1 + 2 = 8`. `8 > 7`, no.
- `(2, 2)`: `1 + 0 + 2 + 2 = 5`. `5 ≤ 7`, count 3.
- `(2, 3)`: `0 + 5 + 2 + 0 = 7`. `7 ≤ 7`, count 4.

The answer is 4. That is the brute force, and it is correct.

Observations from the hand run:

- **The squares overlap a lot.** `(1, 1)` and `(1, 2)` share the plots `0` and `1`. For big `k`, neighbouring squares share almost everything, yet the plain idea adds every plot again.
- **Every square is a rectangle sum.** If any rectangle's sum came in O(1), each square would cost O(1).
- **The ties matter.** 2 of the 4 counted squares sit exactly on the budget.
- **The bottom-right squares matter.** `(2, 3)` is the last top-left plot, `(n - k + 1, m - k + 1)`, and it counts.

**Recap.** 3 things are now clear: (1) the answer needs the rent of every square, (2) every rent is a rectangle sum, and (3) the rectangles overlap so much that adding plots again is the cost to remove. Whatever we build must make 1 rectangle sum cheap.

**A wrong turn first.** The budget is "money you can spend", and the hand writes `if (total < S)`. On Example 1 that counts only the squares costing 4 and 5: 2. **But this gives the wrong answer!** The answer is 4. "At most `S`" includes `S`. **Lesson: translate the words of the statement into the operator before coding, and test a case that sits exactly on the boundary.**

**A second wrong turn.** In 0-based thinking, "the squares end before row `n`" turns into `for r in 1 .. n - k` (exclusive of `n - k + 1`). On Example 1 with `n = 3`, `m = 4`, `k = 2`, that tries only `r = 1` and `c = 1, 2`: the squares `(1, 1)` and `(1, 2)`, count 2. **But this gives the wrong answer!** The last top-left row is `n - k + 1 = 2` and the last column is `m - k + 1 = 3`. **Lesson: count the squares by hand on a small grid (here 2 rows of 3) and check that the loop bounds produce exactly that many.**

### Brute force

```
count = 0
for r = 1 .. n - k + 1:
    for c = 1 .. m - k + 1:
        total = 0
        for i = r .. r + k - 1:
            for j = c .. c + k - 1:
                total += a[i][j]
        if total <= S: count += 1
print count
```

It is clearly correct, and with a 64-bit `total` it has no overflow. How slow is it? There are `(n - k + 1) · (m - k + 1)` squares and each costs `k^2` additions. For `n = m = 600` this is largest near `k = 300`: `301 · 301 · 300 · 300`, about `8 · 10^9` additions. Our C++ version takes about 3.5 seconds on such tests against a 1 second limit. It is still a fine checker for small grids.

Where is the waste? A square's rows are added again for every square that shares them, and every row segment is added plot by plot.

### Better

Remove half the waste first. Build a prefix sum of each row: `R[i][j] = a[i][1] + ... + a[i][j]`, with `R[i][0] = 0`. Then the `k` plots of row `i` inside the square cost 1 subtraction, `R[i][c + k - 1] - R[i][c - 1]`, and a square costs `k` subtractions instead of `k^2` additions.

That is `(n - k + 1) · (m - k + 1) · k` steps. The worst `k` is about `n / 3`: `401 · 401 · 200`, about `3.2 · 10^7`. That is fast enough here. But we can make every square O(1) with the same idea applied once more, down the rows, and that version is also shorter to write.

### Optimal

**Step 1: the prefix table.** Let `P[i][j]` be the rent of the rectangle from row 1 to row `i` and column 1 to column `j`, with `P[0][*] = P[*][0] = 0`. It can be built row by row with a running row total:

```
for i = 1 .. n:
    run = 0
    for j = 1 .. m:
        run += a[i][j]              (the rent of row i, columns 1..j)
        P[i][j] = P[i - 1][j] + run (the rows above, plus this row's part)
```

This is the same as the textbook form `P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]`; the running row total just avoids the subtraction.

**Step 2: any square in 4 lookups.** Let `r2 = r + k - 1` and `c2 = c + k - 1`, the bottom-right plot of the square. Then

```
rent(r, c) = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1]
```

Read it as a picture. `P[r2][c2]` is the whole corner rectangle from `(1, 1)` to `(r2, c2)`. Take away the strip above the square, `P[r - 1][c2]`, and the strip to its left, `P[r2][c - 1]`. The block above-left, `P[r - 1][c - 1]`, was inside both strips, so it was taken away twice: add it back once. What is left is exactly the square.

**Step 3: count.** Loop `r` from 1 to `n - k + 1` and `c` from 1 to `m - k + 1`, and count the rents that are `≤ S`.

Let's build `P` for Example 1:

| P | j = 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| i = 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 2 | 2 | 5 | 6 |
| 2 | 0 | 6 | 7 | 10 | 16 |
| 3 | 0 | 7 | 10 | 15 | 21 |

For example `P[2][3] = 10` is the rent of rows 1 to 2 and columns 1 to 3: `2 + 0 + 3 + 4 + 1 + 0 = 10`. And `P[3][4] = 21` is the whole ground.

Now the 6 squares, with `k = 2`:

- `(1, 1)`: `P[2][2] - P[0][2] - P[2][0] + P[0][0] = 7 - 0 - 0 + 0 = 7`. Counted.
- `(1, 2)`: `P[2][3] - P[0][3] - P[2][1] + P[0][1] = 10 - 0 - 6 + 0 = 4`. Counted.
- `(1, 3)`: `P[2][4] - P[0][4] - P[2][2] + P[0][2] = 16 - 0 - 7 + 0 = 9`. Not counted.
- `(2, 1)`: `P[3][2] - P[1][2] - P[3][0] + P[1][0] = 10 - 2 - 0 + 0 = 8`. Not counted.
- `(2, 2)`: `P[3][3] - P[1][3] - P[3][1] + P[1][1] = 15 - 5 - 7 + 2 = 5`. Counted.
- `(2, 3)`: `P[3][4] - P[1][4] - P[3][2] + P[1][2] = 21 - 6 - 10 + 2 = 7`. Counted.

The rents `7, 4, 9, 8, 5, 7` match the hand run, and the count is 4. Notice the squares in row 1: their `P[r - 1][...]` terms are row 0, all zeros. The zero border is what lets the formula work at the edge of the ground with no `if`.

> **Note:** Make `P` of size `(n + 1) × (m + 1)` with row 0 and column 0 full of zeros, and keep the grid 1-based. Then `P[r - 1][...]` and `P[...][c - 1]` are always valid, even for `r = 1` or `c = 1`, and the statement's 1-based rows match the code.

**Why is it correct?** By the definition of `P`, the 4 rectangles in the formula all start at `(1, 1)`. A plot inside the square is in `P[r2][c2]` only: counted `+1`. A plot above the square (rows `< r`, columns `c..c2`) is in `P[r2][c2]` and `P[r - 1][c2]`: `+1 - 1 = 0`. A plot to the left (rows `r..r2`, columns `< c`) is in `P[r2][c2]` and `P[r2][c - 1]`: `0`. A plot above-left is in all 4: `+1 - 1 - 1 + 1 = 0`. So exactly the plots of the square are added, each once. This is inclusion-exclusion, the 2D form of `pre[r] - pre[l - 1]`.

**What overflow looks like.** Take Example 4, the `3 × 3` grid of `10^9` with `S = 3999999999`. `P[1][2] = 2 · 10^9` still fits in an `int`, but `P[2][2] = 4 · 10^9` does not: in 32 bits it becomes `4 · 10^9 - 2^32 = -294967296`. Because the wrap is the same for every term, each square's 4-lookup total comes out as `-294967296` too, which is below the budget, so an `int` solution prints 4 instead of 0. Nothing crashes and nothing warns. That is why the type is chosen from the limits, before writing the loops.

**How much work is it?** Building `P` is 1 step per plot: `n · m`. Counting is 1 step per square: at most `n · m`. So O(n · m) in all, about `7 · 10^5` simple steps for a `600 × 600` ground, whatever `k` is.

**Complexity boxes.** The brute force is O(n · m · k^2) in the worst case; the row-prefix version is O(n · m · k). What would O(n · m) need? O(1) per square, which a 2D prefix table gives. Sorting or a binary search have nothing to offer here: we must look at every square anyway, and we cannot read the grid in less than O(n · m).

**C++.**

```cpp
vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
for (int i = 1; i <= n; i++) {
    long long run = 0;
    for (int j = 1; j <= m; j++) {
        long long x;
        cin >> x;
        run += x;
        P[i][j] = P[i - 1][j] + run;
    }
}
long long count = 0;
for (int r = 1; r <= n - k + 1; r++) {
    for (int c = 1; c <= m - k + 1; c++) {
        int r2 = r + k - 1, c2 = c + k - 1;
        long long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
        count += (total <= S) ? 1 : 0;
    }
}
cout << count << '\n';
```

`P`, `run`, `total` and `S` are all `long long`. The grid itself is never stored: each rent is read, added to the running row total and forgotten. The loops use `<=` with `n - k + 1` and `m - k + 1`.

**Java.**

```java
long[][] P = new long[n + 1][m + 1];
for (int i = 1; i <= n; i++) {
    long run = 0;
    for (int j = 1; j <= m; j++) {
        run += in.nextLong();
        P[i][j] = P[i - 1][j] + run;
    }
}
long count = 0;
for (int r = 1; r <= n - k + 1; r++) {
    for (int c = 1; c <= m - k + 1; c++) {
        int r2 = r + k - 1, c2 = c + k - 1;
        long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
        count += (total <= S) ? 1 : 0;
    }
}
System.out.println(count);
```

`new long[n + 1][m + 1]` starts full of zeros, so row 0 and column 0 come for free. In Java an `int` overflow does not crash; it wraps and gives a wrong number with no warning, which is why `P` must be `long` from the start.

## Writing The Solution

If the table and the picture are clear, the code is short. Sanity checks first:

- Is `P` of size `(n + 1) × (m + 1)`, with row 0 and column 0 at 0?
- Is `P` built from the rows above (`P[i - 1][j]`) plus this row's running total?
- Does `r` run to `n - k + 1` and `c` to `m - k + 1`, both included?
- Are the 4 lookups `P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1]`, with `- 1` on the top and the left, not on the bottom and the right?
- Is the comparison `total <= S`?
- Are `P`, the total and `S` 64-bit? `S` alone can be `10^18`.
- Is the input read fast? A `600 × 600` grid is about 720 KB, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class instead of `Scanner`.

**Test it against the brute force.** The quickest way to trust a 4-lookup formula is a small stress test: make random grids with `n` and `m` up to 6, random `k` and a budget taken from the rent of a random square, run the fast solution and the brute force, and stop at the first difference. A wrong sign in the formula, a missing `+ P[r - 1][c - 1]` or a loop that stops 1 short shows up within a few tries, and the failing grid is small enough to check by hand. The overflow will not show up that way, because small random grids have small totals; it needs a test with large rents on purpose, which is why the hidden tests have one.

[[code-tabs]]

The C++, Java and Python code follow the same steps. The Python version keeps 2 row references, `top = P[r - 1]` and `bot = P[r + k - 1]`, so the inner loop does fewer lookups. The C version stores `P` in 1 flat array of size `(n + 1) · (m + 1)` and indexes it as `P[i * (m + 1) + j]`. The JavaScript version reads `S` as a `BigInt`, because `10^18` is more than a plain number holds exactly; every square's rent stays below `3.6 · 10^14`, well inside the exact range of a plain number, so the table and the totals are plain numbers.

Notice how short this part is. The real work was in recognising "many overlapping rectangle sums" and writing the 4-lookup formula.

## Testing / Reflection

Let's run the code on Sample 1. First the prefix table fills row by row, then each square is answered with 4 lookups.

[[visual:tent-square-dry-run]]

The row ends of `P` are 6, 16 and 21. The squares cost `7, 4, 9, 8, 5, 7`, and 4 of them are at most 7.

**Time complexity:** O(n · m). The table costs 1 step per plot, and each of the at most `n · m` squares costs 4 lookups. For a `600 × 600` ground that is under `10^6` steps for any `k`, against about `8 · 10^9` for the brute force at `k = 300`.

**Space complexity:** O(n · m) for the table `P`. The grid itself does not need to be stored.

Interesting observations:

- **A prefix table turns "sum of a rectangle" into 4 lookups.** It is the 2D form of `pre[r] - pre[l - 1]`: add the big corner, remove the 2 strips, add back the double-removed block.
- **The cost of the brute force depends on `k`.** It is fast for tiny `k` (few plots per square) and for `k` near `n` (few squares); it is worst in the middle, near `k = n / 2`. Tests must hit that middle to catch it.
- **The zero border removes every edge case.** Without row 0 and column 0, the squares on the top row and the left column would each need an `if`.
- **The type matters before any sum.** `S` alone needs 64 bits, and a `2 × 2` square of large rents already passes `2^31 - 1`.
- **Each level of prefix removes 1 factor of `k`.** Plain adding is `k^2` per square, row prefixes make it `k`, the 2D table makes it 1.

How we tested it:

- The brute force, adding every plot of every square, checked every small test.
- Budgets taken from the rent of a random square put at least 1 square exactly on `S` (they catch `<`); grids of rents 0 to 2 make many such ties.
- Grids where only the bottom-right square fits catch loops that stop 1 row or 1 column early.
- Rents near `10^9` (and every rent `10^9`) push the totals past `2^31 - 1`; Example 4, with a budget of `3999999999`, catches `int` even on a `3 × 3` grid.
- `k = 1`, `k = min(n, m)`, grounds of 1 row or 1 column, and all-zero grounds with a budget of 0 cover the corners.
- `600 × 600` grounds with `k` from 200 to 350 catch the brute force.

Common mistakes:

- `total < S` instead of `total <= S`.
- Top-left loops that stop at `n - k` or `m - k`.
- An `int` prefix table, or an `int` total, or reading `S` into an `int`.
- Putting the `- 1` on the wrong side: `P[r2 - 1][...]` instead of `P[r - 1][...]`.
- Forgetting to add back `P[r - 1][c - 1]`, which makes every square that is not on the top row or the left column too cheap.

Related problems in this chapter: `row-col-total-match` (row and column totals of a grid, the 1D sums that a 2D table generalises), `all-stretch-totals-sum` (sums over every subarray, where each element's share is counted instead of each subarray) and `shortest-k-different-crops` (another timed checkpoint problem, where the clue points to a window instead of a prefix table).

Interview follow-ups:

- **What if the rents can be negative?** Nothing changes: the 4-lookup formula does not care about signs. Only the starting value of a "best" would need care, and here we count.
- **What if we want the cheapest square, not a count?** Keep the minimum total and its top-left plot instead of the counter. Decide with the interviewer how to break ties.
- **What if the tent can be any `h × w` rectangle with a fixed area?** Loop over the pairs `(h, w)` with `h · w` equal to the area; each pair is the same counting with a different shape.
- **What if `q` different budgets are asked?** Compute all square rents once, sort them, and answer each budget with a binary search: count of rents `≤ S`. Sorting and binary search come in the next modules.
- **What if the grid changes between questions?** A prefix table goes stale after an update. A 2D Fenwick tree answers both in O(log n · log m).

**Revision card:** `P[i][j]` = rent of rows `1..i`, columns `1..j`, with a zero row 0 and column 0; square `(r, c)` = `P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1]`; `r ≤ n - k + 1`, `c ≤ m - k + 1`; `total <= S`; 64-bit; O(n · m).

**When a question needs the sums of many overlapping rectangles, build the 2D prefix table once and let each rectangle cost 4 lookups.**
