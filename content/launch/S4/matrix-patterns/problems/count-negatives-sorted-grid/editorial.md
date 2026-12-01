## Problem

**Given an `n × m` table in which every row falls (or stays equal) from left to right and every column falls (or stays equal) from top to bottom, count the values that are below 0.**

```
Input:
4 4
5 3 1 -2
3 2 0 -3
1 0 -1 -4
-1 -2 -3 -6

Output:
8
```

Row 1 has 1 negative value, row 2 has 1, row 3 has 2 and row 4 has 4. In all, 1 + 1 + 2 + 4 = 8. The 2 zeros in the table are not negative, so they are not counted.

## Understand The Problem

Let's not jump to code. The counting is easy; the interesting part is the order of the table, so let's see what it tells us.

The input is **a table of `n` rows and `m` columns** of small integers. The output is **1 number**, the count of values below 0.

The clerk arranged the table in a special way:

- **Each row is non-increasing:** read a row from left to right and the values never go up. `5 3 1 -2` is fine, and so is `0 0 -1`.
- **Each column is non-increasing:** read a column from top to bottom and the values never go up.

So the warmest changes sit at the top-left, and the coldest at the bottom-right. Picture the table as a hill: high in the top-left corner, sloping down to the right and downwards.

What does that mean for the negatives? In a row, once a value is negative, every value to its right is at most that value, so also negative. **The negatives of a row form 1 block at its right end.** The same holds for columns: **the negatives of a column form 1 block at its bottom end.** And as we go down, each row is at most the row above it, cell by cell, so **a lower row has at least as many negatives as the row above it.** The negative cells look like a staircase that climbs from the bottom-left to the top-right.

Now the details that decide the output:

- **0 is not negative.** A change of 0 means the temperature stayed the same. We count only values below 0.
- **Equal values are fine.** `-3 -3 -3` is a non-increasing row. Each of the 3 cells counts.
- **The answer can be 0** (no negatives) **or `n · m`** (every value is negative).

The shape of the solution, before we know it:

```
read the table -> walk it, skipping whole rows or columns when the order allows -> print the count
```

> **Note:** When a problem tells you the input is sorted, ask what the order lets you skip. Here it says: "once you see a negative in a row, you know the rest of that row without looking".

### Questions about the input

- How big is the table? **`n` and `m` from 1 to 1000, and `n · m` at most 2 · 10^5.** So it can be 1 row of 1000, or 1000 rows of 200.
- How big is a value? **From -100 to 100.** Negative, zero and positive are all allowed.
- Is the order guaranteed? **Yes,** for every row and every column. We may rely on it.
- Can neighbours be equal? **Yes.** "Non-increasing" allows equal values.

### Questions about the output

- Is there always an answer? **Yes.** It is a count, from 0 to `n · m`.
- Can the count overflow? **No.** It is at most 2 · 10^5, far inside an `int`.
- Does 0 count? **No.** Only values below 0.

Short questions, but each one changes the code: `< 0` and not `<= 0`, a plain `int` for the count, and the order we are allowed to use.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the 4 × 4 table above → `8`.

**Why this example?** Every row has a different number of negatives, 1, 1, 2 and 4, so the staircase shape is easy to see. It also has zeros right next to negatives, which tests `< 0` against `<= 0`.

**Example 2:** `n = 2, m = 3`, rows `4 2 0` and `0 0 0` → `0`.

**Why this example?** There is no negative at all, but there are 4 zeros. A program that counts `<= 0` prints 4 here.

**Example 3:** `n = 3, m = 2`, rows `7 2`, `0 -1`, `-5 -8` → `3`.

**Why this example?** The top row has no negative, but the rows below do. A program that stops at the first row without negatives prints 0 here, because it believes the rows below are "even warmer". The order goes the other way: lower rows are colder.

Let's start from index 0 on Example 1 and count each row, looking for its first negative from the left:

- Row 0, `5 3 1 -2`: the first negative is at column 3, so there are `4 - 3 = 1` negatives.
- Row 1, `3 2 0 -3`: first negative at column 3, so 1.
- Row 2, `1 0 -1 -4`: first negative at column 2, so `4 - 2 = 2`.
- Row 3, `-1 -2 -3 -6`: first negative at column 0, so `4 - 0 = 4`.

The total is 8. Notice the first-negative columns: 3, 3, 2, 0. They never grow as we go down. That is the staircase, and it is the key to the fast solution.

Observations:

- **In a row, the negatives are a block at the right end.** If the first negative is at column `j`, the row has `m - j` negatives.
- **Going down, the first negative column never moves right.** A lower row is colder, cell by cell.
- **The bottom-left cell is special.** Everything to its right is smaller, and everything above it is larger. So 1 look at it tells us about a whole row or a whole column.

### Brute force

The plainest way ignores the order and looks at every cell:

```
count = 0
for each row i:
    for each column j:
        if g[i][j] < 0: count = count + 1
print count
```

This is clearly correct. It does `n · m` comparisons, at most 2 · 10^5, which is fast in every language. So the brute force would pass this problem. It is our `brute.py`.

Why look for more, then? Because the brute force throws away what the clerk did for us. In an interview this exact table comes with the question "can you use the order?", and in real programs the table is often already in memory and asked about many times, so the cost of reading it is paid once while the cost of each count is paid again and again. Let's see how much the order saves.

### Better

Each row is sorted, so we can find its first negative with **binary search** instead of a scan: about `log m` steps per row. Over all rows that is O(n log m), about 1000 · 8 = 8000 steps for 1000 rows of 200. This uses the row order, but not the column order.

### Optimal

Now let's use both orders. Stand at the **bottom-left cell**, row `n - 1`, column 0. Look at its value:

- **If it is negative:** everything to its right in this row is at most this value, so also negative. The whole rest of the row, from column `j` to `m - 1`, is negative: that is **`m - j` cells**, counted in 1 step. This row is done, so **move up** to the row above.
- **If it is 0 or more:** everything above it in this column is at least this value, so also 0 or more. This column has **no negatives left** in the rows we still have to visit. This column is done, so **move right**.

Each step finishes 1 row or 1 column. There are `n` rows and `m` columns, so the walk ends after **at most `n + m` steps**, when we go above the top row or past the right column.

```
i = n - 1, j = 0, count = 0
while i >= 0 and j < m:
    if g[i][j] < 0: count = count + (m - j), i = i - 1
    else:           j = j + 1
print count
```

Why does moving up keep `j` where it is? The row above is warmer, cell by cell, so its first negative is at column `j` or further right, never further left. The cells to the left of `j` in the rows above were already ruled out, because each of those columns was finished by a "move right" step. So we never need to look back.

Let's walk Example 1. The table is:

```
row 0:  5  3  1 -2
row 1:  3  2  0 -3
row 2:  1  0 -1 -4
row 3: -1 -2 -3 -6
```

- `(3, 0)` is -1, negative. Row 3 has `4 - 0 = 4` negatives. count = 4. Go up.
- `(2, 0)` is 1, not negative. Column 0 is done. Go right.
- `(2, 1)` is 0, not negative. Column 1 is done. Go right.
- `(2, 2)` is -1, negative. Row 2 has `4 - 2 = 2` negatives. count = 6. Go up.
- `(1, 2)` is 0, not negative. Go right.
- `(1, 3)` is -3, negative. Row 1 has `4 - 3 = 1`. count = 7. Go up.
- `(0, 3)` is -2, negative. Row 0 has 1. count = 8. Go up, and we leave the table.

7 steps instead of 16 cell checks, and the count is 8, the same as by hand. The path went up, right, right, up, right, up, up: a staircase.

**Why is it correct?** At every moment, the cells below row `i` are fully counted, and in rows `0` to `i`, the cells left of column `j` are known to be 0 or more. A negative `g[i][j]` lets us count row `i` from `j` to the end and finish it. A non-negative `g[i][j]` proves the column `j` has no negatives in rows `0` to `i`, so we finish that column. When `i` drops below 0, every row is counted; when `j` reaches `m`, every remaining cell is known to be 0 or more. Either way, `count` is the answer.

Now the tempting wrong turns.

The first is **`<= 0` instead of `< 0`.** In everyday talk, "not positive" and "negative" get mixed up. On Example 1 the program still finds the -1 in row 3, but in row 2 it stops at the 0 in column 1 and counts 3 cells, and in row 1 the 0 in column 2 adds 2. **But this gives the wrong answer!** On Example 2 it prints 4, though no value is negative. The lesson: read the comparison in the statement word by word. "Below 0" is `< 0`.

The second is **counting from the wrong end.** A row-by-row program finds the first negative column `j` correctly, then adds `j`. But `j` counts the cells **before** the first negative, the non-negative ones. The negatives are the other `m - j`. On Example 1 it adds 3 + 3 + 2 + 0 = 8, which by bad luck is right, and on Example 2 it prints 6. Check the formula on a row where everything is negative: the first negative is at `j = 0`, and the row has `m - 0 = m` negatives, not 0.

The third is **breaking at the first row with no negatives.** If you only remember that "the rows are sorted", it is tempting to walk from the top and stop at a row that has no negative, as if the rest of the table were warmer still. But the columns fall downwards: lower rows are colder. On Example 3 the top row `7 2` has no negative, the loop stops at once and prints 0 instead of 3. The lesson: when a table is sorted 2 ways, say which way each order runs before you use it.

> **Note:** The staircase only works from a corner where the 2 orders point in opposite directions. From the bottom-left, right means smaller and up means larger. From the top-left, both right and down mean smaller, so 1 look decides nothing. The top-right corner also works: there, a negative means the rest of the column below is negative, so count `n - i` and move left.

**C++: the staircase from the bottom-left corner.**

```cpp
int i = n - 1, j = 0;
int count = 0;
while (i >= 0 && j < m) {
    if (g[i][j] < 0) {
        count += m - j;
        i--;
    } else {
        j++;
    }
}
cout << count << "\n";
```

The loop condition checks both edges: `i >= 0` stops above the top row, `j < m` stops past the right column. The 2 checks also protect `g[i][j]` from reading outside the table.

**Java: the same with `int[][]`.**

```java
int i = n - 1, j = 0;
int count = 0;
while (i >= 0 && j < m) {
    if (g[i][j] < 0) {
        count += m - j;
        i--;
    } else {
        j++;
    }
}
System.out.println(count);
```

Read the table with the `In` reader, because 2 · 10^5 numbers through `Scanner` are slow. An `int` is enough for the count, since it is at most 2 · 10^5.

## Writing The Solution

If the walk is clear, this part is short. Sanity checks first:

- Does the walk start at the bottom-left cell, `(n - 1, 0)`?
- Is the test `< 0`, so zeros are not counted?
- Does a negative cell add `m - j`, the cells from `j` to the end of the row?
- Does a negative cell move up, and a non-negative one move right?
- Does the loop stop when `i < 0` or `j == m`?
- Is the table read fast enough for 2 · 10^5 numbers?

[[code-tabs]]

All 5 programs read the table and walk the staircase from the bottom-left corner. C and JavaScript keep the table as 1 flat list, where the cell `(i, j)` is at position `i · m + j`, which saves building rows. The walk takes at most `n + m` steps; reading the input is the slowest part.

## Testing / Reflection

Let's run the code on Example 1 and watch the walk climb the staircase.

[[visual:staircase-dry-run]]

The walk counts row 3 at once (4 cells), steps right 2 times over 1 and 0, counts row 2 from column 2 (2 cells), steps right once more, and counts rows 1 and 0 with 1 cell each. The count is 8.

**Time complexity:** O(n + m) for the walk, at most 1000 + 1000 = 2000 steps. Reading the table is O(n · m), so the whole program is O(n · m), but the counting itself no longer depends on the size of the table, only on its sides.

**Space complexity:** O(n · m) to hold the table. The walk itself needs only 3 integers.

Interesting observations:

- **The negatives form a staircase.** The first negative column never moves right as we go down.
- **A corner with opposite orders gives a decision at every step.** Bottom-left and top-right work; top-left and bottom-right do not.
- **Each step finishes 1 row or 1 column.** That is why `n + m` steps are enough.
- **The same walk answers other questions.** Count values below any `x`, or search for 1 value, in the same `n + m` steps.
- **For 1 row the walk is a scan from the left, for 1 column a scan from the bottom.** The 2 extremes are easy to check by hand.

How we tested it:

- The brute force, checking every cell, verified every small test.
- Tables full of zeros next to negatives catch `<= 0`.
- Tables with different numbers of negatives in each row catch adding `j` instead of `m - j`.
- Tables whose top rows are warm and bottom rows cold catch the early break.
- Tables with 1 row, 1 column, all negatives and no negatives cover the edges of the walk.
- Tables of 2 · 10^5 cells, 1000 × 200 and 200 × 1000, check the reading speed.

Common mistakes:

- Counting `<= 0`.
- Adding `j` instead of `m - j`.
- Stopping at the first row without negatives.
- Starting at the top-left corner, where 1 look decides nothing.
- Forgetting one of the 2 loop conditions and reading outside the table.
- Using `Scanner` in Java for 2 · 10^5 numbers.

Related problems in this chapter: `sorted-grid-search-steps` (the same corner walk, searching for 1 value), `count-sorted-grid-at-most` (count the values at most `x` in a grid sorted the other way) and `rotation-match-check` (another grid task where 1 corner tells you the direction).

Interview follow-ups:

- **What if you must count values below `x`, not below 0?** Use the same walk with `< x`. Nothing else changes.
- **What if the rows are sorted but the columns are not?** Then only the row order helps: binary search for the first negative in each row, O(n log m).
- **What if there are many queries with different `x`?** Each query is a new walk of `n + m` steps, with no extra memory.
- **What if the table is sorted increasing instead?** Mirror the walk: start at the corner where the 2 orders point in opposite directions again, for example the top-right.
- **Can you find the k-th smallest value in such a table?** Yes: binary search on the value, and count "how many are at most `mid`" with this walk. That comes later in the course.

**Revision card:** start at `(n - 1, 0)`; negative: `count += m - j`, go up; otherwise go right; stop at `i < 0` or `j = m`; use `< 0`; O(n + m) steps.

**A table sorted 2 ways is a staircase: stand at the corner where the 2 orders disagree, and every look finishes a whole row or a whole column.**
