## Problem

**Given an `n x m` rate chart `g` whose every row grows (or stays equal) from left to right and whose every column grows (or stays equal) from top to bottom, answer `q` budgets: for each budget `x`, print how many cells have `g[i][j] ≤ x`.**

```
Input:
3 4 2
1 3 5 8
2 4 6 9
4 7 7 10
6
8

Output:
7
10
```

With a budget of 6, the cells 1, 3, 5 in row 1, the cells 2, 4, 6 in row 2 and the cell 4 in row 3 are affordable: `3 + 3 + 1 = 7`. With a budget of 8 the counts per row are 4, 3 and 3: `10`.

## Understand The Problem

Let's not jump to code. A plan made in a hurry for a 2D problem usually gets one direction wrong, so let's first be sure what is sorted and what is asked.

- **The input is a grid, not a list.** Row `i` is a guest slab, column `j` is a decoration package, and the number in the cell is a price.
- **Both directions are sorted.** Moving right in a row, the price never goes down. Moving down in a column, the price never goes down. Equal neighbours are allowed: `7 7` in row 3 of the sample is fine.
- **The question is a count, not a position.** We do not need to find a cell. We need how many cells are at most `x`.
- **"At most" includes equal.** A family with 6 rupees can take a tent that costs 6. This one word decides whether a cell is counted, so it is easy to get wrong.
- **There are many budgets on the same chart.** The chart is read once; the budgets come one after another. Whatever work we do per budget is multiplied by `q`.

Here is Sample 1 drawn as the chart, with the cells that fit a budget of 6 marked with a star:

| | pkg 1 | pkg 2 | pkg 3 | pkg 4 |
|---|---|---|---|---|
| slab 1 | 1* | 3* | 5* | 8 |
| slab 2 | 2* | 4* | 6* | 9 |
| slab 3 | 4* | 7 | 7 | 10 |

Look at the starred cells. They form a **staircase**: in each row they are a block at the left end, and the blocks get shorter (or stay the same) as we go down. That shape is not luck. If a cell fits the budget, every cell to its left is cheaper or equal, so it fits too. If a cell fits, every cell above it is cheaper or equal, so it fits too. So the affordable cells always hug the top-left corner, and the border between "fits" and "does not fit" is a staircase going down and to the left.

> **Note:** In an interview, say out loud which way each direction is sorted and whether equal values are allowed. "Sorted matrix" can mean the whole grid read row by row is sorted (a stronger rule), or only each row and each column. This chart is the weaker kind: `4` in row 3 is smaller than `8` in row 1, so the rows read one after another are not one sorted list.

The shape of the solution, before we know it:

```
read n, m, q and the chart -> for each budget x: count cells <= x quickly -> print q lines
```

### Questions about the input

- How big is the chart? **From 1 x 1 up to 500 x 500**, so up to 250000 cells.
- Can there be 1 row or 1 column? **Yes.** Then the chart is a plain sorted list.
- How big is a price? **From 0 to 10^9.** It fits in a 32-bit `int`.
- Can prices repeat? **Yes,** in a row, in a column, or everywhere (a chart of all 5s is valid).
- How many budgets? **From 1 to 2 · 10^4.**
- Can a budget be below every price, or above every price? **Yes.** The answers are then 0 and `n · m`.

### Questions about the output

- How many lines? **1 per budget, `q` lines.**
- What is the largest answer? **`n · m = 250000`.** That fits easily in an `int`, so no 64-bit type is needed here, unlike in many counting problems. Say this out loud too: it shows you checked.
- Can the answer be 0? **Yes,** when the cheapest cell, `g[1][1]`, is above `x`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few budgets by hand.

**Example 1:** Sample 1, budgets 6 and 8 → `7` and `10`.

**Why this example?** It has a budget equal to a price in the chart (6), so it checks the "at most" rule. Its rows have different counts (3, 3, 1 for budget 6), so the staircase really has steps. And it is small enough to keep in your head.

**Example 2:** a 2 x 3 chart of all 5s with budgets 4, 5 and 100 → `0`, `6`, `6`.

**Why this example?** Every price is equal. Budget 4 is below everything, budget 5 equals everything, and budget 100 is above everything. These are the 3 extreme answers, and the middle one is the trap: a solution that uses `<` prints 0 instead of 6.

**Example 3:** a 4 x 1 chart `2, 3, 3, 9` with budgets 3 and 1 → `3` and `0`.

**Why this example?** It has a single column, so moving "right" is not possible at all. A method that leans on the columns must still work when there is only 1 of them.

**Example 4:** the chart `1 1 1 / 1 1 9 / 9 9 9` with budget 1 → `5`.

**Why this example?** The rows have counts 3, 2 and 0: the staircase steps down by different amounts, and the last row has nothing. It is the example that catches a walk started from the wrong corner, as we will see.

Let's count Example 1 with budget 6 by hand, row by row, from the first cell:

- Row 1: `1 ≤ 6`, `3 ≤ 6`, `5 ≤ 6`, `8 > 6`. Since the row is sorted, nothing after the 8 can fit. Count 3.
- Row 2: `2 ≤ 6`, `4 ≤ 6`, `6 ≤ 6` (equal counts), `9 > 6`. Count 3.
- Row 3: `4 ≤ 6`, `7 > 6`. Count 1.
- Total: `3 + 3 + 1 = 7`.

And with budget 8: row 1 has `1, 3, 5, 8` (4 cells, the 8 is equal), row 2 has `2, 4, 6` (3 cells, then `9 > 8`), row 3 has `4, 7, 7` (3 cells, then `10 > 8`). Total `4 + 3 + 3 = 10`.

Observations:

- **In one row, the affordable cells are a prefix.** The row is sorted, so once a cell is too dear, the rest of the row is too.
- **Going down, the prefix can only get shorter.** Row 2 is at least as dear as row 1 cell by cell, so it cannot afford a cell that row 1 cannot.
- **Going up, the prefix can only get longer.** This is the same fact read the other way, and it is the one we will use.
- **The answer is the sum of the prefix lengths.** So we need, for each row, where its prefix ends.
- **Every budget is a fresh question,** but the chart does not change, so whatever we learn about the chart is reused.

**A wrong turn first.** The lesson of this chapter showed a staircase walk, and a hand that has not thought about it yet starts where we always start in a grid: the top-left corner. "Begin at `(1, 1)`, keep a pointer `j`, move it right while the cell is at most `x`, add `j`, go down a row, and carry on from the same `j`." On Example 4 with budget 1: in row 1, `j` moves over `1, 1, 1` to 3, add 3. In row 2, `j` is already 3, the walk cannot move, add 3. In row 3, add 3 again. Total 9. **But this gives the wrong answer!** The answer is 5: row 2 affords only 2 cells (its last cell is 9) and row 3 affords none. Going down, the prefix gets shorter, so the pointer has to move left, and this walk never does. Even if we let it move left, the top-left corner gives no clear rule: from `(1, 1)` both "right" and "down" lead to dearer cells, so a comparison with `x` does not say which way to go. **Lesson: a staircase walk must start at a corner where the 2 moves go in opposite directions, one to cheaper cells and one to dearer cells. In this chart those corners are the bottom-left and the top-right.**

**A second slip.** Someone writes the walk from the right corner but compares with `<`. On Example 2, budget 5, no cell is strictly below 5, so it prints 0. **But this gives the wrong answer!** The answer is 6. **Lesson: read "at most" as `≤` and test a budget that equals a price.**

### Brute force

The simplest idea follows the question word for word: for each budget, look at every cell.

```
for each budget x:
    count = 0
    for i = 1 .. n:
        for j = 1 .. m:
            if g[i][j] <= x: count++
    print count
```

It is clearly correct, and it ignores the sorting completely, which is a hint that it wastes something.

How slow is it? Each budget looks at `n · m` cells. At the limits that is `250000` cells times `2 · 10^4` budgets, `5 · 10^9` checks. A simple Java version of it takes over 6 seconds on our largest tests against a 2 second limit. It is still useful: it is the checker we compare against on small tests.

Where is the waste? In a row, once we see `8 > 6`, every cell after it is also above 6, yet the brute force checks them all. And it never uses the columns at all.

### Better

Each row is sorted, so the prefix length of a row is exactly what a **binary search** gives: the number of cells `≤ x` is the position of the first cell `> x`. In C++ that is `upper_bound(row.begin(), row.end(), x) - row.begin()`. In Java we write the small loop by hand.

Per budget this costs `n` binary searches of about `log2(m) ≈ 9` steps each: about `4500` steps for a 500 x 500 chart, so `9 · 10^7` steps for all budgets. That passes in C++ and Java. It uses the rows being sorted, but still ignores the columns. The columns tell us that the prefix of the row above starts at least where the prefix of this row ends, and binary search throws that away and searches the whole row again.

### Optimal

Use both directions. Start at the **bottom-left** cell and walk up the rows with a column pointer `j`:

1. Set `j = 0` and `count = 0`.
2. For the rows from the last one up to the first:
   - while `j < m` and `g[i][j] ≤ x`, move `j` right by 1;
   - now the row's prefix is exactly `g[i][0..j-1]`, so add `j` to `count`.
3. Print `count`.

Why can `j` start where the row below stopped, and never move left? When we arrive at row `i`, `j` is the count of row `i + 1`, so `g[i + 1][k] ≤ x` for every `k < j`. The column rule says `g[i][k] ≤ g[i + 1][k]`, so `g[i][k] ≤ x` too. Every cell left of `j` in row `i` fits, and we only need to check from `j` onwards. That is the whole proof.

Let's walk Example 1 with budget 6, using 1-based row numbers for reading:

- Row 3 (bottom): `j = 0`. Cell `4 ≤ 6`, `j = 1`. Cell `7 > 6`, stop. Add 1, `count = 1`.
- Row 2: `j = 1`. Cell `4 ≤ 6`, `j = 2`. Cell `6 ≤ 6`, `j = 3`. Cell `9 > 6`, stop. Add 3, `count = 4`.
- Row 1: `j = 3`. Cell `8 > 6`, stop at once. Add 3, `count = 7`.

Budget 8:

- Row 3: `4, 7, 7` all fit, `j = 3`; `10 > 8`, stop. `count = 3`.
- Row 2: `j = 3`, cell `9 > 8`, stop. `count = 6`.
- Row 1: `j = 3`, cell `8 ≤ 8`, `j = 4`, the row ends. `count = 10`.

Both match the hand count. And Example 4, the one that broke the top-left walk, with budget 1: row 3 (`9 9 9`) gives `j = 0`, row 2 (`1 1 9`) moves `j` to 2, row 1 (`1 1 1`) moves `j` to 3. Total `0 + 2 + 3 = 5`. Correct.

**The same walk, said as a staircase.** The classic way to describe it: stand at `(n - 1, 0)`. If the cell is `≤ x`, the whole column above it fits (the column only gets cheaper going up), so add `i + 1` and step right. If the cell is `> x`, the whole row to its right is too dear, so step up. Stop when you leave the chart. Our loop adds row by row instead of column by column, but it visits the same cells in the same order: each "step right" is a `j++`, each "step up" is the end of a row. Both give the same count; the row form is a little shorter to write and its loop is easy to check.

**Counting the steps.** For one budget, the outer loop runs `n` times. The pointer `j` starts at 0, only grows, and stops at `m`, so the inner `while` moves at most `m` times in total, over all rows together. That is at most `n + m` steps per budget, `1000` for a 500 x 500 chart. For `2 · 10^4` budgets that is `2 · 10^7` steps, against `5 · 10^9` for the brute force and `9 · 10^7` for binary search.

> **Note:** The top-right corner works just as well: walk the rows from the first one down, with `j` starting at `m` and only moving left while `g[i][j - 1] > x`. The rule is the same: pick a corner where 1 move makes things cheaper and the other makes things dearer, so every comparison throws away a whole row or a whole column.

**C++.**

```cpp
int j = 0;
int c = 0;
for (int i = n - 1; i >= 0; i--) {
    while (j < m && g[i][j] <= x) j++;
    c += j;
}
```

The order of the 2 tests in the `while` matters: `j < m` first, so that `g[i][m]` is never read. In C++ that read would be past the end of the row, which is undefined behaviour, not a clean error.

**Java.**

```java
int j = 0;
int c = 0;
for (int i = n - 1; i >= 0; i--) {
    while (j < m && g[i][j] <= x) j++;
    c += j;
}
```

The same code. In Java the wrong order would throw `ArrayIndexOutOfBoundsException` as soon as a row fits completely, for example with a budget above every price. `&&` stops at the first false test, so with `j < m` first the array is never touched out of range.

**Complexity boxes.** Brute force is `O(n · m)` per budget. Could sorting help? We could put all `n · m` prices in 1 sorted list and binary search each budget: `O(n · m · log(n · m))` once, then `O(log(n · m))` per budget. That is even faster per budget, but it throws away the structure we were given and costs extra memory; it is a good follow-up, not the lesson. Binary search per row is `O(n log m)`. The staircase is `O(n + m)` per budget, and with no other information we cannot do much better per budget: the border between affordable and dear cells can pass through about `n + m` cells, and a method that does not look at them cannot know where it is.

## Writing The Solution

If the staircase picture is clear, the code is a few lines. Sanity checks first:

- Does the walk start at the bottom row, with `j = 0`?
- Is the row loop going up (`i` from `n - 1` down to 0)?
- Is the test `g[i][j] <= x`, with the equal sign?
- Is `j < m` tested before `g[i][j]` is read?
- Is `j` reset to 0 and `c` to 0 for every budget, and not between rows?
- Is `c` added once per row, after the `while`, and not inside it?
- Is the chart read once, before the budgets?

**About the input size.** The largest charts have 250000 numbers, and there are up to `2 · 10^4` budgets, so the input is close to 900 KB. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`; Java uses the small `In` class with a `BufferedReader`. Both collect all answers in 1 string and print once.

**About resetting.** The most common bug in multi-query code is a variable that is set up once outside the query loop and then carries over. Here both `j` and `c` belong to one budget. If `j` were declared outside the `while (q--)` loop, the second budget would start where the first stopped, which is wrong whenever the second budget is smaller.

**Test it against the brute force.** A short stress test (random sorted charts up to 6 x 6 with prices up to 10, random budgets, compare with the 2 loops) finds the `<` bug and the wrong-corner bug in a few tries. To build a random sorted chart, set each cell to `max(cell above, cell to the left) + a small random step`; that keeps every row and column non-decreasing.

[[code-tabs]]

The C++ and Java programs match line by line: read the chart into a 2D array, then for each budget run the staircase and append the count. The C version keeps the chart in 1 flat block and uses `g[i * m + j]`, which is the same cell. The JavaScript version keeps each row as its own array. Python does the same walk; it is the slowest language here, and the staircase is what keeps it fast enough: about `2 · 10^7` simple steps, where the brute force would need `5 · 10^9`.

## Testing / Reflection

Let's run the code on Sample 1. Watch `j` stay put or move right as the rows go up, and the count grow by `j` each row.

[[visual:tent-chart-dry-run]]

For budget 6 the rows give `j = 1, 3, 3` from the bottom up, and the count becomes 1, 4, 7. For budget 8 they give `j = 3, 3, 4`, and the count becomes 3, 6, 10.

**Time complexity:** `O(n · m)` to read the chart, then `O(n + m)` per budget, so `O(n · m + q · (n + m))` in all. At the limits that is about `2.5 · 10^5 + 2 · 10^7` steps, against `5 · 10^9` for the brute force.

**Space complexity:** `O(n · m)` for the chart, plus `O(1)` per budget (only `j` and `c`).

Interesting observations:

- **The answer region is always a staircase.** In any row- and column-sorted grid, the cells `≤ x` hug the top-left corner and their border steps down to the left. Counting them means tracing that border.
- **The right corner turns 1 comparison into a decision.** At the bottom-left, "fits" means "the whole column above fits, go right", and "too dear" means "the whole row to the right is too dear, go up".
- **The pointer is monotone.** `j` never moves back, which is why the whole walk is `n + m` steps and not `n · m`. This is the same idea as the two-pointer technique, laid on a grid.
- **The same walk answers "is `x` in the chart?"** Stop when a cell equals `x`. That is the search problem of this chapter; counting is the same walk with an adder.
- **Equal values need no special case,** as long as the comparison is `≤`.

How we tested it:

- The brute force checked every small test.
- Budgets taken from the chart's own prices, and charts with long runs of equal prices, catch `<` instead of `≤`.
- Charts whose lower rows are much dearer, and the hand-made `1 1 1 / 1 1 9 / 9 9 9`, catch a walk from the top-left.
- 1-row and 1-column charts check that the walk does not need both directions to exist.
- Budgets below the cheapest price and at `10^9` give the answers 0 and `n · m`.
- 500 x 500 charts with `1.7 · 10^4` budgets make the `O(n · m)` per budget idea time out.

Common mistakes:

- Starting the walk at the top-left, where both moves make prices go up.
- Using `<` instead of `≤`.
- Reading `g[i][j]` before checking `j < m`.
- Forgetting to reset `j` for each budget.
- Adding `j` inside the `while` loop, so a row is counted several times.
- Using a 64-bit type "to be safe" is harmless here, but say why an `int` is enough: the count is at most 250000.

Related problems in this chapter: `sorted-grid-search-steps` (the same staircase used to find one value and count the steps), `count-negatives-sorted-grid` (the same count with the fixed budget "below 0") and `saddle-points-grid` (another problem where a row fact and a column fact must hold together).

Interview follow-ups:

- **What if the budgets are given in increasing order?** Then the staircase for the next budget is to the right of the previous one, so you can keep a pointer per row and only move them forward: `O(n · m + q · n)` in all.
- **What if you need the k-th cheapest cell?** Binary search on the price: for a guess `p`, count cells `≤ p` with this staircase, and find the smallest `p` whose count is at least `k`. That is `O((n + m) · log(maxPrice))`.
- **What if prices can change between budgets?** The staircase still works per budget, but each change must keep the rows and columns sorted. If that cannot be promised, a 2D Fenwick tree over price ranks is the next tool.
- **What if the chart is huge and there are millions of budgets?** Sort all prices once into 1 list and binary search each budget: `O(log(n · m))` per budget, at the cost of a copy of the chart.
- **What if the rows are sorted but the columns are not?** Then the staircase breaks; use binary search per row, `O(n log m)` per budget.

**Revision card:** start at the bottom-left; go up the rows; move `j` right while `g[i][j] ≤ x`; add `j`; `j` never moves left; `O(n + m)` per budget; `≤` not `<`; the top-left corner does not work.

**When a grid is sorted in 2 directions, start at the corner where the 2 moves disagree: every comparison then throws away a whole row or a whole column.**
