## Problem

**Given a field of `n` rows and `m` columns of crop codes, and a number `k`, the tractor visits the plots in a clockwise spiral from the top-left plot. Print the code of the `k`-th plot it visits, or `-1` if the field has fewer than `k` plots.**

```
Input:
3 4 11
7 3 5 2
4 9 1 8
6 2 7 3

Output:
9
```

The tractor goes right along the top row (`7 3 5 2`), down the right column (`8 3`), left along the bottom row (`7 2 6`) and up the left column (`4`). That is the outer ring, 10 plots. The 11th plot is the first plot of the inner ring: row 2, column 2, with code 9.

## Understand The Problem

Let's not jump to code. Let's first be very sure what "spiral" means here, because the whole problem is the order of the visits.

The tractor always does **4 straight walks** on the part of the field it has not visited yet:

1. the **top row**, from left to right;
2. the **right column**, from top to bottom (without the corner it already took in step 1);
3. the **bottom row**, from right to left (without the corner it took in step 2);
4. the **left column**, from bottom to top (without the 2 corners it already took).

After these 4 walks, the outer ring is done. What is left is a smaller field, 2 rows shorter and 2 columns narrower. The tractor does the same 4 walks on it, and so on.

On the 3 × 4 example, the outer ring has `4 + 2 + 3 + 1 = 10` plots. What is left is 1 row of 2 plots: row 2, columns 2 and 3 (counting from 1). The tractor walks that row from left to right, so plot 11 is the code 9 and plot 12 is the code 1. And then it is finished: all `3 · 4 = 12` plots are visited.

Now the details that decide the output:

- **`k` counts from 1.** The 1st plot is the top-left plot. So `k = 1` always prints the top-left code.
- **Every plot is visited exactly once.** So there are exactly `n · m` visits. If `k` is larger than that, there is no `k`-th plot, and we print `-1`.
- **The field may be a single row or a single column.** Then there is no "ring" at all, only 1 straight walk. This is where most spiral code breaks.
- **We print 1 number:** a crop code, or `-1`.

The shape of the solution, before we know it:

```
read the grid -> walk the spiral, counting plots -> at count k print that code -> if the walk ends first print -1
```

> **Note:** A spiral is not 1 clever loop. It is 4 simple loops in a row, repeated. If you can write "walk this row from here to there" without mistakes, you can write a spiral. The only hard part is knowing when a walk must be skipped.

### Questions about the input

- How big is the field? **`n` and `m` are each at least 1, and `n · m` is at most 2 · 10^5.** So a 1 × 200000 field is allowed, and so is a 447 × 447 one.
- How big is `k`? **From 1 to 10^9.** It can be far larger than the number of plots.
- What are the codes? **Whole numbers from 1 to 99.** No code is 0 or negative, so `-1` can never be confused with a real code.

### Questions about the output

- Is there always an answer? **No.** If `k > n · m`, the answer is `-1`.
- Can 2 different plots be "the `k`-th"? **No.** The spiral order is fixed, so the output is unique.
- Do we need 64-bit numbers? **Not for the codes.** The count of visits is at most 2 · 10^5, and `k` is at most 10^9, which still fits in a 32-bit `int`. We use `long long` / `long` for `k` and the count anyway, because it costs nothing.

Short questions, but each one changes the code: the `-1` case, the counting from 1, and the single row or column.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's do a few cases by hand first.

**Example 1:** the 3 × 4 field above with `k = 11` → `9`.

**Why this example?** It has a full outer ring (all 4 walks happen) and then an inner part that is only 1 row. So it shows both the normal ring and the leftover single row, and `k = 11` lands just after the ring.

**Example 2:** 1 row `4 8 1 6 2` with `k = 6` → `-1`.

**Why this example?** A single row has no right column below its first row, no bottom row that is different from the top row, and no left column. The tractor makes 1 walk of 5 plots and stops. Asking for plot 6 must give `-1`. A spiral that walks the same row back from right to left would "find" a 6th plot here, the code 6, and that is wrong.

**Example 3:** 1 column `5 9 2 7` with `k = 3` → `2`.

**Why this example?** A single column is the other thin case. The "top row" is only the plot 5, then the "right column" is the rest of the column: 9, 2, 7. So the 3rd plot is 2. The walk must not come back up the same column.

Let's start from index 0 and walk Example 1 by hand, keeping the 4 boundaries. In code we count rows and columns from 0, so the field has rows 0 to 2 and columns 0 to 3. At the start, `top = 0`, `bottom = 2`, `left = 0`, `right = 3`.

- **Top row** (row `top = 0`), columns 0 to 3: codes 7, 3, 5, 2. Count is 4. This row is done, so `top` becomes 1.
- **Right column** (column `right = 3`), rows 1 to 2: codes 8, 3. Count is 6. This column is done, so `right` becomes 2.
- **Bottom row** (row `bottom = 2`), columns 2 down to 0: codes 7, 2, 6. Count is 9. `bottom` becomes 1.
- **Left column** (column `left = 0`), rows 1 down to 1: code 4. Count is 10. `left` becomes 1.

Now `top = 1`, `bottom = 1`, `left = 1`, `right = 2`. That is the inner part: row 1, columns 1 and 2.

- **Top row** (row 1), columns 1 to 2: code 9 is plot 11. That is `k`, so we print 9 and stop.

If `k` were 13, we would go on: code 1 is plot 12, then `top` becomes 2. Now `top > bottom`, so nothing is left. The right column walk is "rows 2 to 1", which is empty. And here comes the trap: the bottom row. `bottom` is still 1, and the row 1 is the row we just walked! If we walk it again from right to left, we visit plots 1 and 9 a second time, as plots 13 and 14. That is exactly the bug in Example 2.

Observations:

- **Each walk uses only the 4 boundaries.** The top row walk goes along row `top` from `left` to `right`; the right column walk goes along column `right` from `top` to `bottom`; and so on.
- **After each walk, 1 boundary moves inward by 1.** The top row is done, so `top + 1`; the right column is done, so `right - 1`; then `bottom - 1`; then `left + 1`.
- **Whenever `top > bottom` or `left > right`, nothing is left.** The field has no rows or no columns that are still unvisited.
- **That can happen in the middle of a ring,** after the top row or after the right column. So it must be checked again before the bottom row and before the left column.

### Brute force

The most natural way to think of a spiral is to drive it like a real tractor. Keep the current cell and a direction: right, down, left, up. Mark every visited cell. At every step, look at the next cell in the current direction. If it is outside the field, or already visited, turn clockwise (right → down → left → up → right) and step that way.

```
r = 0, c = 0, direction = right
for step = 1 to n * m:
    mark (r, c) visited
    if step == k: print g[r][c] and stop
    if the next cell in this direction is outside or visited: turn clockwise
    move 1 cell
print -1
```

This is clearly correct: the tractor turns exactly at the edges of the field and at the edge of the part it already visited, which is what a spiral is. It is our `brute.py`.

How slow is it? It does at most `n · m` steps, each O(1), so at most 2 · 10^5 steps. That is fast. The cost is somewhere else: it needs a second grid of `n · m` "visited" marks, and the turning rule has more moving parts (2 direction arrays, a range check, a visited check) where a small slip sends the tractor off the field. In this problem the brute force is not too slow. It is just more code and more memory than we need.

> **Note:** Not every brute force is too slow. Sometimes the simple idea is fast enough, and the better idea wins on memory, clarity, or because it can be pushed further later. Here the 4-boundary walk needs no visited grid, and it is the walk that later problems, like rotating a single ring, build on.

### Optimal

Instead of a visited grid, keep the **4 boundaries** of the part that is not visited yet: `top`, `bottom`, `left`, `right`. All 4 are inclusive: the unvisited part is rows `top..bottom` and columns `left..right`. Then 1 ring is 4 loops:

```
while top <= bottom and left <= right:
    for j = left to right:        visit (top, j)        // top row
    top = top + 1
    for i = top to bottom:        visit (i, right)      // right column
    right = right - 1
    if top <= bottom:
        for j = right down to left:  visit (bottom, j)  // bottom row
        bottom = bottom - 1
    if left <= right:
        for i = bottom down to top:  visit (i, left)    // left column
        left = left + 1
```

"Visit" means: add 1 to the count, and if the count is now `k`, the answer is this plot's code. If the `while` loop ends and the count never reached `k`, the answer is `-1`.

Why do the top row and the right column need no check? The `while` condition just said `top <= bottom` and `left <= right`, so the top row is real. After it, `top` grows by 1, and the right column loop `for i = top to bottom` simply runs 0 times if `top > bottom`. That is safe: it does nothing. The bottom row and the left column are different. The bottom row loop `for j = right down to left` does **not** depend on `top` at all. If `top > bottom`, the row `bottom` was already walked as a top row, and the loop would walk it again. The same for the left column and `left > right`. Those 2 `if` checks are what make the spiral correct on thin fields.

Let's check the checks on the 3 thin cases.

**1 row, `1 5`** (`n = 1, m = 5`): the top row visits all 5 plots, then `top = 1 > bottom = 0`. The right column loop runs 0 times, `right = 3`. The check `top <= bottom` is false, so the bottom row is skipped. The check `left <= right` is true (0 ≤ 3), so we enter the left column walk: `for i = bottom down to top` = `for i = 0 down to 1`, which runs 0 times. `left = 1`. The `while` ends because `top > bottom`. Total: 5 visits. Correct.

**1 column, `4 1`** (`n = 4, m = 1`): the top row visits 1 plot, `top = 1`. The right column visits rows 1 to 3: 3 plots, `right = -1`. Now `top <= bottom` is true (1 ≤ 3), so we enter the bottom row walk: `for j = -1 down to 0`, 0 times. `bottom = 2`. The check `left <= right` is false (0 > -1), so the left column is skipped. Total: 4 visits. Correct.

**3 × 5**: the outer ring has `5 + 2 + 4 + 1 = 12` plots. Then `top = 1, bottom = 1, left = 1, right = 3`: 1 row of 3. The top row visits 3 plots (total 15), `top = 2`. The right column is empty, `right = 2`. The check `top <= bottom` is false: skip. Without it, the tractor would walk row 1 back from column 2 to column 1 and count 2 fake plots, 16 and 17. With `k = 16`, the correct answer is `-1`, and the code without the check prints a code.

**Why is it correct?** At the start of every `while` round, the unvisited plots are exactly the rectangle `top..bottom × left..right`. The 4 walks visit its border once each, in clockwise order from its top-left corner, and the 4 boundary moves shrink the rectangle to its inside. The 2 checks make sure that when the rectangle is only 1 row or 1 column thick, its border is walked once, not twice. So the walk visits all `n · m` plots, each once, in spiral order, and the count of the `k`-th visit is exactly the `k`-th plot.

Now the tempting wrong turns.

The first is to **drop the 2 checks**, because "the `while` already checks `top <= bottom`". On a square field, or on Example 1 with `k = 11`, everything looks fine. **But this gives the wrong answer!** On Example 2 the single row is walked forward and then backward, so the program thinks there are 9 plots, and for `k = 6` it prints 6 instead of `-1`. The `while` condition is checked only at the start of a ring, but the field can run out in the middle of a ring. The lesson: every walk that can repeat an old row or column needs its own check.

The second wrong turn is **counting from 0**. It is natural in code: "`seen = 0`, check `seen == k`, then `seen++`". But then the first plot is checked as visit 0, so the program prints the plot after the right one. On Example 1 it prints 1 (plot 12) instead of 9. The fix is to add 1 first and then compare, so that the first plot is visit 1. Test it with `k = 1`: the answer must be the top-left code.

The third wrong turn is **forgetting the `-1`**. If you first build the whole list of codes in spiral order and then print `order[k - 1]`, it works for every `k ≤ n · m`, but for a larger `k` the index is outside the list. In Python that crashes, in C++ it is undefined behaviour. Always check `k ≤ n · m` first, or stop the walk early and print `-1` if it ends.

> **Note:** 3 tiny fields test almost every spiral bug: 1 × 5, 5 × 1 and 3 × 5. Count the plots your code visits on each. If any count is not `n · m`, a check is missing or a boundary moves at the wrong time.

**C++: the walk stops at the `k`-th plot.**

```cpp
int walk(long long k) {
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    long long seen = 0;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++)
            if (++seen == k) return g[top][j];
        top++;
        for (int i = top; i <= bottom; i++)
            if (++seen == k) return g[i][right];
        right--;
        if (top <= bottom) {
            for (int j = right; j >= left; j--)
                if (++seen == k) return g[bottom][j];
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--)
                if (++seen == k) return g[i][left];
            left++;
        }
    }
    return -1;
}
```

`++seen == k` adds 1 first and then compares, so the top-left plot is visit 1. Returning from inside the loops is the easiest way to stop 4 nested walks at once.

**Java: the same walk.**

```java
static int walk(long k) {
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    long seen = 0;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++)
            if (++seen == k) return g[top][j];
        top++;
        for (int i = top; i <= bottom; i++)
            if (++seen == k) return g[i][right];
        right--;
        if (top <= bottom) {
            for (int j = right; j >= left; j--)
                if (++seen == k) return g[bottom][j];
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--)
                if (++seen == k) return g[i][left];
            left++;
        }
    }
    return -1;
}
```

In Java, `g` is an `int[][]` read with the `In` reader. A field of 1 × 200000 is 1 row of 200000 numbers, so a fast reader matters; `Scanner` would be slow.

## Writing The Solution

If the 4 walks are clear, this part is short. Sanity checks first:

- Are all 4 boundaries inclusive, starting at `0, n - 1, 0, m - 1`?
- Does each walk move its own boundary right after it: `top++`, `right--`, `bottom--`, `left++`?
- Is there an `if (top <= bottom)` before the bottom row and an `if (left <= right)` before the left column?
- Is the count increased before the comparison, so the first plot is visit 1?
- If the walk ends without reaching `k`, is `-1` printed?
- On 1 × 5, 5 × 1 and 3 × 5, does the walk visit exactly `n · m` plots?

[[code-tabs]]

All 5 programs walk the rings with the 4 boundaries and stop as soon as the count reaches `k`. The Python version puts the walk in a function so that `return` can leave all the loops at once. The C version keeps the grid in 1 flat array, with plot `(i, j)` at index `i * m + j`, because `n` and `m` are only known after reading. The JavaScript version does not even convert the codes to numbers until it prints the answer.

## Testing / Reflection

Let's run the code on Example 1 and watch the boundaries move.

[[visual:spiral-kth-dry-run]]

After the 4 walks of the outer ring, the count is 10, and the boundaries are `top = 1`, `bottom = 1`, `left = 1`, `right = 2`. The next top row walk starts at row 1, column 1, and that is the 11th plot, code 9.

**Time complexity:** O(min(k, n · m)). Each visit is O(1), and the walk stops at the `k`-th plot or after all `n · m` plots. Reading the input is O(n · m) anyway, so the total is O(n · m), at most about 2 · 10^5 steps.

**Space complexity:** O(n · m) for the grid we read, and O(1) extra: 4 boundaries and a counter. The brute force needs a second `n · m` grid of visited marks.

Interesting observations:

- **A spiral is 4 straight walks per ring.** Each walk is a plain `for` loop along 1 boundary.
- **Each walk shrinks 1 boundary.** After the 4 walks, the field is 2 rows and 2 columns smaller.
- **The field can run out in the middle of a ring.** That is why the bottom row and the left column need their own checks.
- **Thin fields are the real tests.** A square field never shows the missing checks.
- **The `k`-th visit can be found without storing the order.** Count and stop; no list of `n · m` codes is needed.

How we tested it:

- The brute force, the tractor with a direction and visited marks, checked every small test.
- Single rows and single columns with `k = n · m + 1` catch a walk without the 2 checks.
- 3 × 5 and 5 × 3 fields with `k = 16` catch it in the middle of a bigger field.
- Tests with `k = n · m`, the very last plot, and `k = 1` catch counting from 0.
- Tests with `k` larger than `n · m`, up to 10^9, catch a program that indexes a list without checking.
- Fields of 1 × 200000, 200000 × 1 and 447 × 447 check the boundaries at the largest size.

Common mistakes:

- No `if (top <= bottom)` before the bottom row, or no `if (left <= right)` before the left column.
- Starting the right column at the old `top`, so the top-right corner is visited twice.
- Counting visits from 0.
- Printing `order[k - 1]` without checking `k ≤ n · m`.
- Mixing up rows and columns: `g[j][top]` instead of `g[top][j]`.
- Using `n` where `m` is meant when the field is not square; a square test will not catch it.

Related problems in this chapter: `layer-sums-rings` (the same rings, but adding up each ring), `rotate-anticlockwise-in-place` (turning a square grid), `zigzag-diagonal-print` (another fixed order of visiting a grid), and `spiral-cell-value-query` (the same question with a huge spiral, where walking is too slow).

Interview follow-ups:

- **What if there are many questions `k` on the same field?** Build the whole spiral order once into a list of `n · m` codes, then answer each question in O(1).
- **What if the field is huge, say 10^9 × 10^9, and the codes follow a formula?** You cannot walk it. Count how many plots the full outer rings hold: ring `r` has `2 · (n - 2r) + 2 · (m - 2r) - 4` plots. Skip whole rings, then find the position inside 1 ring with a little arithmetic. That is `spiral-cell-value-query`.
- **What if the tractor goes anticlockwise, or starts at another corner?** The same 4 walks in another order: for anticlockwise from the top-left, go down the left column first, then along the bottom row, then up the right column, then back along the top row.
- **What if the question is the reverse: which visit number is plot `(r, c)`?** The ring of `(r, c)` is `min(r, c, n - 1 - r, m - 1 - c)`. Skip the rings outside it, then see which of the 4 walks of that ring contains it.
- **What if you must print the field in spiral order with no extra memory?** The walk above already uses only 4 numbers and a counter.

**Revision card:** 4 boundaries `top, bottom, left, right`; top row then `top++`; right column then `right--`; `if (top <= bottom)` bottom row then `bottom--`; `if (left <= right)` left column then `left++`; count from 1, stop at `k`, print `-1` if the walk ends first.

**A spiral is 4 plain walks around a shrinking rectangle: move each boundary after its walk, check again before walking back, and test it on a single row and a single column.**
