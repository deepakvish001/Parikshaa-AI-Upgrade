## Problem

**A plot is an `n x m` grid of free (`.`) and blocked (`#`) cells. Count the rectangles of whole cells, with sides along the grid, that contain only free cells. The plot can have `4 · 10^5` cells, and the count can reach about `8 · 10^10`.**

```text
Input              Output
3 4                32
..#.
....
#...
```

There are 32 free rectangles: 4 of them have their bottom side in row 1, 14 in row 2 and 14 in row 3.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a counting problem on a grid, ask "what exactly counts as different?", "how big can each side be?" and "how big can the count get?". The first fixes the meaning, the second rules out some slow methods, and the third decides the type of every counter.

Let's break the statement into its **key parts**:

- A site is a **rectangle of whole cells**, sides along the grid lines. No rotation, no other shapes.
- **Every cell** inside must be free. One `#` spoils the whole rectangle.
- We **count** sites, we do not choose one. Every free rectangle counts once.
- Two sites are **different** when any of their four sides differ. A 1 x 1 site inside a 2 x 2 site is a different site. So in a free 2 x 2 plot the four single cells, the two rows, the two columns and the whole block are nine different sites, even though they overlap.
- A single free cell is a site. An all-blocked plot has 0 sites.

Before any logic, let's write the shape of the function we will fill in:

```python
def count_sites(grid, n, m):
    # grid: n strings of length m, '.' free and '#' blocked
    # return: the number of all-free rectangles of whole cells
    ...
```

We don't know the inside yet. But the answer can be huge while the grid is only `4 · 10^5` cells. So we cannot list the rectangles one by one. We must count them **in groups**.

### Questions about the input

- How big is the grid? **`n · m ≤ 4 · 10^5`.** It can be square (about 632 x 632), one long row, one long column, or anything in between.
- What characters? **Only `.` and `#`**, exactly `m` per row.
- Can every cell be free? **Yes.** Then every rectangle of the plot counts.
- Can every cell be blocked? **Yes.** Then the answer is 0.

> **Note:** The questions are short, but each answer can change the solution. "Only the product `n · m` is bounded" is the one that matters most. A method that is fine on a 632 x 632 grid can be hopeless on a 10 x 40000 grid, and our tests contain both.

### Questions about the method

- May we try every rectangle? **Correct, but far too many.** A rectangle is two rows and two columns, about `n^2 · m^2 / 4` choices.
- Is there a one-dimensional tool we know? **Yes, two.** The lesson's histogram: for a row of bars, the stack tells each bar where the nearest lower bar is. And the lesson's sum of subarray minimums, which counts something over all stretches of a row at once. A grid is a pile of rows; maybe each row gives a histogram, and maybe the count for a row is such a sum.
- Do we need the rectangles themselves? **No**, only how many there are. That is a strong hint for the contribution way of thinking: give each rectangle to one "owner" and count per owner.

### Questions about the order of work

- Can we read the plot one row at a time, from the top? **Yes.** We will count each rectangle when we reach its **bottom** row.
- Can we count each rectangle at one special cell? **Yes**: its bottom-right cell. Every rectangle has exactly one, so counting "rectangles per bottom-right cell" counts each rectangle exactly once.
- Could we count by columns instead of rows? **Yes, by symmetry**: fix the right column, build "free cells going left" per row, and run the same method down the rows. The answer is the same. We pick rows because the input comes row by row.

### Questions about the output

- How big is the answer? For one free row of `L` cells it is `L(L + 1) / 2`; with `L = 4 · 10^5` that is about **`8 · 10^10`**, far past `2147483647`. A free 632 x 632 plot has `(632 · 633 / 2)^2`, about `4 · 10^10`. **64-bit** everywhere.
- It is below `2^53`, so JavaScript numbers hold it exactly.
- Do the counts per cell get big? **No**: `ends[c]` is a sum of at most `c + 1` heights, each at most `n`, so it is at most `n · m = 4 · 10^5`. Only the **total** grows huge. Still, it costs nothing to keep `ends` 64-bit too, and then the product `h[c] · (c − p)` never needs a second thought.
- One number, on one line. There is nothing to choose and no tie to break: every free rectangle simply counts once, exactly once.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 5
.....
answer 15 = 5 + 4 + 3 + 2 + 1
```

**Why this example?** One free row. Every pair `left ≤ right` gives a site, so there are `5 · 6 / 2 = 15`. It reminds us that the count grows like the **square** of the length.

```text
2 2
..
..
answer 9 = 4 (1 x 1) + 2 (1 x 2) + 2 (2 x 1) + 1 (2 x 2)
```

**Why this example?** A free square. Rectangles of every shape inside it count, and the total is `(2 · 3 / 2) · (2 · 3 / 2) = 9`: choose the two rows, then the two columns.

```text
3 3
.#.
...
.#.
answer 16
```

**Why this example?** It is the second sample, a plus sign with two blocked cells. Seven single cells, three pieces of the middle row, six pieces of the two outer columns, and no 2 x 2 block, because each one touches a `#`. It checks that one blocked cell spoils every rectangle through it.

```text
3 4
..#.
....
#...
answer 32
```

**Why this example?** It is the first sample. It is small enough to count by hand, row by row, and it has blocked cells at the top and at the bottom, so the heights of the columns go up and down.

One more small example shows how much a single blocked cell removes. A free 3 x 3 plot has `6 · 6 = 36` sites. Block the centre cell. Which sites die? Exactly those that contain the centre: their top row is 1 or 2, their bottom row 2 or 3, their left column 1 or 2 and their right column 2 or 3, so `2 · 2 · 2 · 2 = 16` of them. The answer is `36 − 16 = 20`. This "count everything, subtract what contains the bad cell" idea works for one `#`, but with many `#` cells the overlaps get out of hand. We need a method that never looks at a `#` more than once per row.

Let's write down what we notice:

- A free plot of `n x m` has `(n(n + 1) / 2) · (m(m + 1) / 2)` sites. That is the largest possible count for its size. Why? A rectangle is fixed by choosing its top and bottom rows (`n(n + 1) / 2` ways, counting top = bottom) and its left and right columns (`m(m + 1) / 2` ways), and in a free plot every choice works.
- Every site has exactly one **bottom-right cell**. If we know, for every cell, how many sites end there, the answer is the sum.
- For a fixed bottom row `r`, a site is decided by its left edge, its right edge and its height. Its height can be anything from 1 up to the smallest "free height" among its columns.

### Brute force

Try every rectangle, and check it with 2D prefix sums of blocked cells. `P[r][c]` is the number of `#` in the top-left `r x c` block of the plot. The number of `#` in rows `t..b`, columns `l..rr` (0-based) is

```text
P[b+1][rr+1] - P[t][rr+1] - P[b+1][l] + P[t][l]
```

and the rectangle is a site when this is 0. Why? `P[b+1][rr+1]` counts the whole top-left block that ends at row `b` and column `rr`. Subtracting `P[t][rr+1]` removes the rows above `t`, subtracting `P[b+1][l]` removes the columns left of `l`, and the corner above `t` and left of `l` was removed twice, so we add `P[t][l]` back.

```python
def count_sites(grid, n, m):
    P = [[0] * (m + 1) for _ in range(n + 1)]
    for r in range(n):
        for c in range(m):
            P[r + 1][c + 1] = P[r][c + 1] + P[r + 1][c] - P[r][c] + (grid[r][c] == "#")
    total = 0
    for t in range(n):
        for l in range(m):
            for b in range(t, n):
                for rr in range(l, m):
                    if P[b + 1][rr + 1] - P[t][rr + 1] - P[b + 1][l] + P[t][l] == 0:
                        total += 1
    return total
```

This is **`O(n^2 · m^2)`**: about `4 · 10^10` rectangles for a 632 x 632 plot. It is our checker for plots up to 7 x 7 and nothing more.

**A better method: fix the bottom row.** For each row `r`, compute the column heights `h[c]`: the number of free cells going up from row `r` in column `c` without a break. They update from the row above in one pass: a free cell adds 1, a `#` resets to 0.

Now fix the bottom-right cell `(r, c)` and a left edge `l ≤ c`. A site with these three sides is free exactly when its height is at most every `h[l..c]`. So its height can be `1, 2, ..., min(h[l..c])`: that is `min(h[l..c])` sites. Summing over `l`:

```text
ends(r, c) = sum over l = 0..c of min(h[l..c])
answer     = sum over all cells (r, c) of ends(r, c)
```

The direct way walks left from `c` and keeps the running minimum:

```python
for r in range(n):
    for c in range(m):
        h[c] = h[c] + 1 if grid[r][c] == "." else 0
    for c in range(m):
        low = big
        for l in range(c, -1, -1):
            if h[l] == 0:
                break
            low = min(low, h[l])
            total += low
```

This is **`O(n · m^2)`** in the worst case. On a free 632 x 632 plot it is about `1.3 · 10^8` steps, fine. On a free 10 x 40000 plot it is about `8 · 10^9` steps: far too slow. Our anti tests are wide free plots.

What could be faster? We need, for every column `c`, the sum of minimums of all stretches `l..c` that end at `c`. That is a "sum of subarray minimums" question, one row at a time, and the lesson's stack answers such questions in `O(m)` per row. That gives **`O(n · m)`** in all.

> **Note:** Don't decide yet which observation will be useful; list them all. Here "count each site at its bottom-right cell" turned a count of rectangles into a sum over cells, and "fix the bottom row" turned the grid into histograms. Two small moves, and the problem became the lesson's problem.

**Wrong turn 1: count only the maximal rectangles.** It is tempting to reuse the "largest rectangle" stack directly: every popped bar describes a maximal free rectangle, so why not add up something about those? But a maximal rectangle contains many smaller sites, and the smaller sites of different maximal rectangles overlap. Adding "sites inside each maximal rectangle" counts the overlap again and again. On the second sample, the plus sign, the maximal rectangles are the middle row (1 x 3) and the two outer columns (3 x 1 each). Each holds `3 · 4 / 2 = 6` sites, so the sum is 18, but the true answer is 16: the cells where the middle row meets the columns are counted twice. **Lesson: when counting, give every object exactly one owner. A bottom-right cell is a clean owner; a maximal rectangle is not.**

### Optimal

We want, in each row, `ends[c] = sum over l ≤ c of min(h[l..c])` for every column, in `O(m)` for the whole row.

Let `p` be the nearest column to the left of `c` with `h[p] < h[c]` (strictly lower), or `p = −1` if there is none. Split the left edges `l` into two groups.

- **`l` after `p`** (`p < l ≤ c`): every column in `l..c` has height at least `h[c]` (`p` was the nearest lower one), so `min(h[l..c]) = h[c]`. There are `c − p` such `l`, giving `h[c] · (c − p)`.
- **`l` at or before `p`** (`l ≤ p`): the stretch `l..c` contains `p`, and the columns after `p` up to `c` are all at least `h[c] > h[p]`. So `min(h[l..c]) = min(h[l..p])`. Summing over these `l` gives exactly `ends[p]`.

So:

```text
ends[c] = h[c] * (c - p) + ends[p]        (ends[-1] = 0)
```

And `p`, the previous strictly lower column, is the lesson's "previous smaller element": walk the columns from the left with a stack, pop while `h[top] ≥ h[c]`, and the top that remains is `p`. Then push `c`.

Before the grid, let's see the recurrence on one histogram, because the picture explains it. Take heights `3 1 2 2 4`. For each column `c`, list `min(h[l..c])` for `l = 0..c`:

```text
c  h[c]  min(h[l..c]) for l = 0..c   sum = ends[c]   p    h[c]*(c-p) + ends[p]
0  3     3                           3               -1   3*1 + 0 = 3
1  1     1 1                         2               -1   1*2 + 0 = 2
2  2     1 1 2                       4               1    2*1 + 2 = 4
3  2     1 1 2 2                     6               1    2*2 + 2 = 6
4  4     1 1 2 2 4                   10              3    4*1 + 6 = 10
```

Read each list from the right (from `l = c` going left): the minimum starts at `h[c]` and can only stay or drop as `l` moves left. It is a **staircase going down**. The first drop happens exactly at `p`, the nearest lower column. Everything right of `p` is one flat step of height `h[c]` and length `c − p`; everything from `p` leftwards is exactly the staircase of column `p`, already summed in `ends[p]`. For `c = 4`: the step `4` has length 1, and the rest, `1 1 2 2`, is the list of column 3, whose sum is 6. So `ends[4] = 4 + 6 = 10`.

The stack holds exactly the corners of the current staircase: the columns where the minimum drops when you walk left. That is why "previous smaller element" and "sum of minimums" go together so naturally.

Here is the whole first sample, row by row (0-based columns; `p = −1` means "no lower column"):

```text
row 0: h = 1 1 0 1
  c=0: p=-1, ends = 1*1 + 0          = 1
  c=1: p=-1, ends = 1*2 + 0          = 2      (col 0 has the same height: popped)
  c=2: p=-1, ends = 0*3 + 0          = 0      (a blocked cell ends no site)
  c=3: p=2,  ends = 1*1 + ends[2]=0  = 1
  row sum 4
row 1: h = 2 2 1 2
  c=0: p=-1, ends = 2*1              = 2
  c=1: p=-1, ends = 2*2              = 4
  c=2: p=-1, ends = 1*3              = 3
  c=3: p=2,  ends = 2*1 + ends[2]=3  = 5
  row sum 14
row 2: h = 0 3 2 3
  c=0: p=-1, ends = 0                = 0
  c=1: p=0,  ends = 3*1 + ends[0]=0  = 3
  c=2: p=0,  ends = 2*2 + ends[0]=0  = 4
  c=3: p=2,  ends = 3*1 + ends[2]=4  = 7
  row sum 14
answer 4 + 14 + 14 = 32
```

The two small warm-up examples come out right as well. On the free row `.....`, every height is 1, every `p` is `−1` (equal heights are popped), and `ends` is `1 2 3 4 5`: the cell in column `c` ends the `c + 1` sites that start anywhere from column 1 to column `c + 1`. The sum is 15. On the free 2 x 2 plot, row 0 has heights `1 1` and `ends = 1 2`; row 1 has heights `2 2` and `ends = 2 4`. The sum is `3 + 6 = 9`, the same as `3 · 3`.

Let's check one number by hand. In row 1, column 3 has `ends = 5`. The sites with bottom-right cell `(row 1, col 3)` are: left edge 3, heights 1 and 2 (two sites); left edge 2, height 1 only (column 2 has height 1); left edge 1, height 1; left edge 0, height 1. That is `2 + 1 + 1 + 1 = 5`. The formula said `2 · 1` for the left edge after `p = 2`, plus `ends[2] = 3` for the left edges 0, 1, 2, which see the same limit (height 1) as column 2 itself. Both agree.

And the second sample, the plus sign:

```text
row 0: h = 1 0 1   p = -1 -1 1   ends = 1 0 1    row sum 2
row 1: h = 2 1 2   p = -1 -1 1   ends = 2 2 4    row sum 8
row 2: h = 3 0 3   p = -1 -1 1   ends = 3 0 3    row sum 6
answer 2 + 8 + 6 = 16
```

In row 1, column 2 has `ends = 4`: with left edge 2, heights 1 and 2 (the column is free in rows 0 and 1), and with left edges 1 and 0, height 1 only, because column 1 is blocked in row 0. In row 2, the blocked middle cell resets column 1, so nothing crosses it, and the outer columns each end 3 sites: their full height, one per top row.

Why is it safe to pop a column `j` with `h[j] ≥ h[c]`? A later column `k` looks for its nearest column with height `< h[k]`. If `h[j] < h[k]`, then also `h[c] ≤ h[j] < h[k]`, and `c` is closer to `k`. So `j` can never again be anyone's `p`. That is the same argument as in every monotonic stack: farther and not better means useless forever.

**What about equal heights?** We pop on `≥`, so `p` is the previous **strictly** lower column. Would popping only on `>` (so that `p` could be an equal column) be wrong? Let's check: if `h[p] = h[c]`, the left edges after `p` still see minimum `h[c]`, and the left edges at or before `p` see `min(h[l..p])`, because `h[p] = h[c]` and the columns between are at least that. So `ends[c] = h[c] · (c − p) + ends[p]` holds for an equal `p` too. Both pop rules give the same counts. This is unlike the contribution problems of the lesson, where the owner of a subarray had to be unique among equal elements: here the owner is the bottom-right **cell**, which is unique by itself, and `p` is only a shortcut for computing a sum. It is worth checking such things instead of copying a tie rule from another problem.

**A second way to see the same count.** Fix the bottom row `r` and forget about bottom-right cells for a moment. Every site with bottom row `r` is a stretch of columns `a..b` together with a height from 1 to `min(h[a..b])`. So the number of sites with bottom row `r` is

```text
sum over all stretches a..b of min(h[a..b])
```

which is exactly the lesson's **sum of subarray minimums**, for the histogram of row `r`. The lesson solved it with the contribution technique: each column `i` is the minimum of `(i − left[i]) · (right[i] − i)` stretches, where one side stops at a lower-or-equal column and the other only at a strictly lower one (the tie rule, so that a stretch with two equal minimums is counted once). On row 1 of the first sample, `h = 2 2 1 2`:

```text
i  h[i]  left (prev <=)  right (next <)  stretches   contribution
0  2     -1              2               1 * 2 = 2   4
1  2     0               2               1 * 1 = 1   2
2  1     -1              4               3 * 2 = 6   6
3  2     2               4               1 * 1 = 1   2
sum 4 + 2 + 6 + 2 = 14
```

The same 14 as the `ends` method. Both methods are `O(m)` per row. The `ends` recurrence needs one stack walk and no tie rule; the contribution method needs two walks and a careful tie rule. We use `ends`, but knowing that the two agree is a strong check, and it ties this problem directly to the lesson.

**Wrong turn 2: forget the carry.** The term `h[c] · (c − p)` is easy to see; the term `+ ends[p]` is easy to forget. Without it, each cell counts only the sites whose left edge is after the nearest lower column, and every wider site, the ones that pass under a lower column, is lost. On the first sample this prints 25 instead of 32: in row 1, column 3 gets 2 instead of 5, and so on. **Lesson: when a sum splits into "a new part" and "the same as before", the "same as before" part is a value you have already computed: carry it.**

**Wrong turn 3: 32-bit counters.** Each `ends[c]` is small (at most `n · m`), but the total is not: a free 632 x 632 plot has about `4 · 10^10` sites, and one free row of `4 · 10^5` cells about `8 · 10^10`. In Java or C++ with an `int` total, these overflow. **Lesson: size a counter by the largest possible answer, `(n(n + 1) / 2) · (m(m + 1) / 2)`, not by the size of the input.**

Pseudocode:

```text
h = [0] * m; ends = [0] * m; total = 0
for r in 0 .. n - 1:
    for c in 0 .. m - 1:
        h[c] = h[c] + 1 if grid[r][c] == '.' else 0
    stack = empty
    for c in 0 .. m - 1:
        while stack not empty and h[top] >= h[c]:
            pop
        p = top if stack not empty else -1
        ends[c] = h[c] * (c - p) + (ends[p] if p >= 0 else 0)
        total += ends[c]
        push c
return total
```

Each column is pushed and popped at most once per row, so each row is `O(m)` and the plot is **`O(n · m)`**.

Why "at most once"? The inner `while` loop can pop many columns for one `c`, which looks expensive. But a column, once popped, is gone for the rest of the row; it is never pushed again in that row. Over the whole row there are `m` pushes, so there can be at most `m` pops in total, however they are spread out. This "pay for each pop with the push that came before" argument is the reason every monotonic stack is linear.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Are the heights updated for the whole row **before** the stack walk? Yes; `ends[c]` needs the new heights.
- Is the stack cleared at the start of every row? Yes.
- Is `ends[p]` read from **this** row? Yes: `p < c`, so `ends[p]` was just written in the same row. We reuse one array for all rows, and the values of the previous row are overwritten from left to right before they are read.
- Is a blocked cell handled? Yes: `h[c] = 0`, so `ends[c] = 0 · (c − p) + ends[p]`. And with `h[c] = 0` the stack pops everything (all heights are `≥ 0`), so `p = −1` and `ends[c] = 0`. A blocked cell ends no site.
- Are `ends`, the product `h[c] · (c − p)` and `total` all 64-bit? Yes; in C++, Java and C we cast `h[c]` to a 64-bit type before multiplying.
- Does an all-blocked plot give 0? Yes, every `ends[c]` is 0.

Reading the grid: each row is one word of `.` and `#`, up to `4 · 10^5` characters. C reads it with `scanf("%s", ...)` into a buffer of `m + 2`; Java with `BufferedReader.readLine()`; Python and JavaScript split the whole input on whitespace.

[[code-tabs]]

The final code is a little shorter than the largest-rectangle code of the lesson: there is no sentinel, because nothing is measured when a column is popped. All the work happens when a column is **pushed**, at which moment we know its `p`.

One array `ends` serves every row. At column `c` of row `r`, the cells `ends[0..c−1]` already hold this row's values, and `ends[c..m−1]` still hold the previous row's values, which we never read. Since `p < c`, the read of `ends[p]` always sees this row. If you prefer clarity over saving memory, use a fresh array per row; the cost is the same `O(m)`.

> **Note:** The same `ends` recurrence counts, in one dimension, the sum of the minimums of all subarrays ending at each index. Summing it over all indices gives the lesson's "sum of subarray minimums" in a second way, without any tie rule. Two different-looking methods for the same sum are a good test of understanding: try to prove they agree.

## Testing / Reflection

Let's watch the code on the first sample: for every cell, the nearest lower column, the number of sites that end there, and the running total.

[[visual:plot-sites-dry-run]]

### What is the time complexity?

Each row costs `O(m)` for the heights and `O(m)` for the stack walk. Over `n` rows, the time complexity is **`O(n · m)`**, about `10^6` simple steps for the largest plot.

```text
method                          632 x 632 free     10 x 40000 free
every rectangle                 about 4 * 10^10    about 4 * 10^10
walk left from every cell       about 1.3 * 10^8   about 8 * 10^9
histogram + stack per row       about 10^6         about 10^6
```

The middle method is fine on the square plot and hopeless on the wide one. The constraint on `n · m` allows both shapes, so only the stack method passes every test.

Python handles this well too: the two inner loops do a handful of operations per cell, so `4 · 10^5` cells take a fraction of a second. JavaScript uses typed arrays for `h` and the stack, and a `Float64Array` for `ends`, whose values stay below `2^53` and are therefore exact.

Where does the time actually go? Two loops per row, both touching each cell a constant number of times on average. There is no hidden cost: no sorting, no searching, no table of all pairs. The only data that crosses from one row to the next is the array `h`; the stack and `ends` are rebuilt in every row.

### What is the space complexity?

`O(m)` besides the grid: `h`, `ends` and the stack, each with `m` cells.

### Interesting observations

- Counting by **bottom-right cell** is what makes the count exact. Every rectangle has one such cell, so nothing is counted twice and nothing is lost. Any fixed corner would do; the bottom-right one fits our reading order, because when we reach a cell, everything above it and to its left has been seen.
- The histogram turns two dimensions into one. The rows above `r` matter only through one number per column, the height.
- `ends[c]` is a running **sum of minimums**. The stack gives `p`, and the carry `ends[p]` reuses work, so each cell costs `O(1)` on average.
- Unlike the lesson's contribution counts, this method does not care whether `p` is strictly lower or lower-or-equal. The owner of each rectangle is a cell, already unique.
- The free `n x m` plot is the worst case for the size of the answer, `(n(n + 1) / 2) · (m(m + 1) / 2)`. A quick check on any output: it can never be bigger than that, and it is exactly that when there is no `#`.
- Transposing the plot does not change the answer: rectangles are the same, read sideways. That gives a free second check, useful in testing.
- A blocked cell does more than end no site: it resets its column's height, so every site above it in later rows must stop above it. One `#` in the middle of a free plot removes all the rectangles that cover it, which is a lot; the edge test with one blocked cell shows how much.
- The method never builds a rectangle. It counts them in bulk: one `ends` value stands for up to `4 · 10^5` rectangles at once. Counting without listing is the whole point of contribution-style methods.
- The answer for one row alone is the number of pairs `left ≤ right` inside each run of free cells. The full method, with `n = 1`, reduces to exactly that, since every height is 0 or 1.

### Common mistakes

- Forgetting the `+ ends[p]` carry: only the narrow sites are counted (25 instead of 32 on the first sample).
- 32-bit counters: a free 632 x 632 plot has about `4 · 10^10` sites.
- Not resetting the height to 0 at a `#`: heights grow through blocked cells, and sites through them are counted.
- Counting the sites inside each maximal rectangle: overlapping sites are counted many times.
- Using `ends[p]` from the previous row: if you keep two arrays, use the current row's one.
- Walking left from every cell: correct, but `O(n · m^2)` on wide plots.

How sure can we be? A **stress test** against the brute force: thousands of random plots up to 7 x 7 with 0% to 50% blocked cells, plus all-free and all-blocked plots. The carry bug fails on almost any plot with a lower column in the middle. A second check: compare the answer for a plot and for its transpose. A third check needs no other program: on an all-free plot the answer must be exactly `(n(n + 1) / 2) · (m(m + 1) / 2)`, and putting a single `#` in the top-left cell must remove exactly the `n · m` rectangles that contain that cell, because such a rectangle must start in row 1 and column 1, and its bottom-right cell can be any of the `n · m` cells. Small closed forms like these catch formula slips quickly.

Here is a way to build intuition for the size of the answer. In a random plot where each cell is blocked with chance 20%, a tall thin rectangle quickly hits a `#`, so most sites are short: heights of 1 to 5 rows dominate. In a plot with long free columns (our "columns" tests), the heights grow large and the stack holds long staircases. Both kinds of plots are in the tests, and the method does not care which one it gets.

How are the big tests built? Wide free plots (10 x 40000 and 20 x 20000) for the slow walk; a free 632 x 632 plot and a free single row of `4 · 10^5` cells for the 32-bit counters; columns of random heights rising from the bottom, so that `p` jumps far to the left and the carry matters a lot.

> **Note:** From the science of learning: after solving, explain the formula `ends[c] = h[c] · (c − p) + ends[p]` out loud to someone, in words, without symbols. If you can say why each of the two parts is there, you will remember it much longer than if you only read it.

Let's also be honest about what the tests cannot see. The answer is one number, so a program that is wrong by a tiny amount on rare shapes could still pass a weak test set. That is why the random small plots use many different densities of `#`, from none to half, and why some plots have staircases and columns of random heights: these shapes make `p` land in many different places, so every part of the recurrence is used.

### Edge cases our tests check

One free cell, one blocked cell, two single cells, one free row, an all-blocked plot, an all-free plot, two free squares, two blocks side by side, a block touching the right edge, one blocked cell inside a free plot, a staircase, equal heights on both sides of a lower column, single cells in one row, a free 632 x 632 plot, single rows and single columns of `4 · 10^5` cells, columns of random heights, and wide free plots where walking left from every cell runs out of time.

### Interview follow-ups

- "Count only the free **squares**." Use the square-size table: `s[r][c] = 1 + min(s[r − 1][c], s[r][c − 1], s[r − 1][c − 1])` for a free cell. The number of free squares with bottom-right cell `(r, c)` is exactly `s[r][c]`, so the answer is the sum of the table. No stack needed.
- "Find the largest free rectangle." The lesson's histogram stack again, once per row; each popped bar measures a maximal rectangle. Counting and maximising use the same histograms, with different stack work.
- "Count the free rectangles of area at least `K`." Much harder: the simple carry no longer works, because each left edge contributes `max(0, min(h) − ceil(K / width) + 1)`, which depends on the width. A good place to say that the method needs rethinking.
- "Count the free rectangles that contain a given cell `(x, y)`." Count all of them, then subtract those entirely above row `x`, below it, left of column `y` or right of it, and add back the overlaps (inclusion and exclusion over four sides). Each part is the same count on a smaller plot.
- "Answer the count for every possible bottom row separately." That is just the row sums we already compute (4, 14 and 14 on the first sample): print them instead of adding them. Many follow-ups are answered by printing a number the method already has.
- "Report the count modulo `10^9 + 7` for plots with `n · m` up to `10^7`." The method is the same, but `ends` and `total` are kept modulo. The input would then need a compressed format.
- "The plot is huge but has few blocked cells, say `k` of them." Then most rows are identical runs, and the histograms change only near blocked cells; methods that jump over blank stretches can be much faster than `O(n · m)`. Saying this shows you see where the cost really comes from.
- "Count the free rectangles with an odd area." Split each count by the parity of width and height: a rectangle has odd area only when both are odd. The histogram method can carry, for each cell, how many of its sites have an odd width and how many have an odd height, but the minimum makes this delicate. A good discussion question rather than a quick change.
- "Count the rectangles that are entirely **blocked**." Swap the roles of `.` and `#` and run the same code. Small changes in the question that only rename things should cost no new thinking.

**Reflection links a new idea to an old one: the lesson summed the minimums of subarrays with a stack, and here fixing the bottom row turns the plot into histograms, counting each site at its bottom-right cell turns the count into such sums, and the carry `ends[p]` lets every cell reuse the work of the nearest lower column, so one pass over the plot counts billions of rectangles.**
