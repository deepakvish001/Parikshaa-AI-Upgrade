## Problem

**For each board size `n`, count the ways to put `n` queens on an `n × n` board so that no two attack each other, and print the first such board in dictionary order of its column list, or `none`.**

```text
Input        Output
3            2
4            2 4 1 3
6            4
2            2 4 6 1 3 5
             0
             none
```

Size 4 has two boards, `2 4 1 3` and `3 1 4 2`, and the first one in dictionary order is `2 4 1 3`. Size 6 has only 4 boards. Size 2 has none, so its second line is `none`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, settle the shape of the answer before the search. "Do you want all boards, the count, or one board?" and "If one board, which one?" Here it is the count and the first board in dictionary order. Asking this early tells you the search must visit every board (for the count), and that the order of the tries decides which board is first.

Let's break the statement into its **key parts**:

- A queen attacks its **row**, its **column** and its **two diagonals**. No two queens may share any of them.
- So every row holds **exactly one queen**. A board is fully described by a list of `n` columns, one per row.
- We need **two answers** per size: the **number** of boards, and the **first** board in dictionary order of the column list.
- Dictionary order compares row `1` first. A board whose first queen is in column `1` comes before one whose first queen is in column `2`, and so on.
- The output uses columns `1` to `n`. The code uses `0` to `n − 1` and adds `1` when it prints.
- Sizes **2 and 3 have no board**, and the output is `0` and `none`. Size **1 has one board**: a lonely queen.
- `placeQueens` must be **recursive**, place one row per call, and **check the new queen at once** with three mark arrays.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int placeQueens(int r, int n, vector<int>& colOf, vector<bool>& colUsed, vector<bool>& d1, vector<bool>& d2,
                vector<int>& first) {
    // base case: r == n: every row has a queen: save the board if it is the first, return 1
    // for every column c from left to right: skip c if its column or a diagonal is marked
    //     place: colOf[r] = c, set the three marks; recurse on r + 1; clear the three marks
    // return the number of boards found below this call
}
```

We don't know every line yet. But we know what goes in (the queens of rows `0` to `r − 1` and their marks) and what comes out (a count, and maybe the first board).

### Questions about the input

- Can `n` be 1? **Yes.** One queen, one board.
- How big is `n`? **At most 10.** The largest count is 724.
- Can a size repeat? **Yes.** Each one is answered on its own.
- How many sizes? **At most 10.** So at most ten searches.

### Questions about the output

- How many lines per size? **Two**: the count, then the board or `none`.
- Columns from 0 or from 1? **From 1.**
- Is any board fine for the second line? **No.** It must be the first in dictionary order.
- When is it `none`? **Exactly when the count is 0.**

> **Note:** The count and the first board come from one search. Do not run a second search for the board. If the columns are tried from left to right, the first board the search reaches is already the first in dictionary order, so you only have to remember the first leaf.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1
1
1
```

**Why this example?** It is the smallest case and the one people get wrong by memory. "There is no answer below 4" is true for 2 and 3, not for 1. A single queen has nothing to attack.

```text
n = 3
0
none
```

**Why this example?** It shows a search that fails everywhere. Put the first queen in any column; the second row has at most one safe column, and the third row then has none. It is the base of our hand run and dry run, because it shows every kind of dead end in a tree of only 6 calls.

```text
n = 4
2
2 4 1 3
```

**Why this example?** It is the smallest board with an answer after 1, and its first board does **not** start in column 1. A queen in the corner of a 4 × 4 board blocks too much. So "the first board" really needs the search: you cannot guess it.

Some observations:

- **One queen per row.** Choosing the column of row `0`, then of row `1`, and so on, never puts two queens in one row. That is pruning by the way we build the board.
- **Columns:** a boolean array `colUsed` of size `n`.
- **The diagonal going down to the left:** every cell on it has the same `r + c`. The values run from `0` to `2n − 2`, so `d1` has `2n − 1` places, index `r + c`.
- **The diagonal going down to the right:** every cell on it has the same `r − c`. The values run from `−(n − 1)` to `n − 1`. Arrays have no negative places, so we **shift** by `n − 1`: index `r − c + n − 1`, again from `0` to `2n − 2`.
- With these arrays the check of a new queen is three lookups, `O(1)`, no matter how many queens are on the board.

Let's check the shift on the board of size 4, at the cells of `2 4 1 3` (rows and columns from 0 here):

```text
cell (r, c)   r + c   r - c   r - c + 3
(0, 1)          1      -1        2
(1, 3)          4      -2        1
(2, 0)          2       2        5
(3, 2)          5       1        4
```

All four values of `r + c` differ, and all four shifted values of `r − c` differ. That is exactly why this board is safe.

### Brute force

Since each row and each column has one queen, a board is a **permutation** of the columns. Python's `itertools.permutations(range(n))` lists all `n!` of them, and in dictionary order. A permutation is a good board when its `n` values of `r + c` are all different and its `n` values of `r − c` are all different. Count the good ones, and the first good one is the first board.

Let's run it by hand on size 4. The permutations start like this:

```text
(0, 1, 2, 3)   r - c = 0, 0, 0, 0       drop
(0, 1, 3, 2)   r - c = 0, 0, -1, 1      drop
(0, 2, 1, 3)   r - c = 0, -1, 1, 0      drop
...            every board with column 0 first fails
(1, 3, 0, 2)   r + c = 1, 4, 2, 5   r - c = -1, -2, 2, 1   keep: first board 2 4 1 3
...
(2, 0, 3, 1)   keep
...
count = 2
```

```python
good = [p for p in permutations(range(n))
        if len({r + p[r] for r in range(n)}) == n and len({r - p[r] for r in range(n)}) == n]
```

This is our `brute.py`, and it is correct. But it checks only at the end. For `n = 10` it builds `10! = 3628800` permutations to find 724 boards, and with ten sizes of 10 that is 36 million. It also has no idea of "stop as soon as two queens attack": the permutation `(0, 1, ...)` is dead after two rows, yet all `8!` boards that start this way are still built. So let's search row by row and cut a branch the moment a queen is attacked.

### Optimal

Let's use the **leap of faith**. We make one promise:

> `placeQueens(r)` counts every safe board whose rows `0` to `r − 1` are the queens already placed, saves the first of them if no board is saved yet, and returns the count. It may assume that the placed queens do not attack each other, and that the three arrays mark exactly what they attack.

With that promise the function is short:

- **Base case:** `r == n`. Every row has a queen, and every queen was checked against all earlier ones when it was placed. So this is one safe board. If no board is saved yet, save `colOf`. Return `1`.
- **Recursive case:** for every column `c` from `0` to `n − 1`: if `colUsed[c]`, `d1[r + c]` or `d2[r − c + n − 1]` is set, **skip `c` at once**. Otherwise set `colOf[r] = c`, set the three marks, call `placeQueens(r + 1)`, add its count to `ways`, and clear the three marks. Return `ways`.

```python
def place_queens(r, n, col_of, col_used, d1, d2, first):
    if r == n:
        if not first:
            first.extend(col_of)
        return 1
    ways = 0
    for c in range(n):
        if col_used[c] or d1[r + c] or d2[r - c + n - 1]:
            continue
        col_of[r] = c
        col_used[c] = d1[r + c] = d2[r - c + n - 1] = True
        ways += place_queens(r + 1, n, col_of, col_used, d1, d2, first)
        col_used[c] = d1[r + c] = d2[r - c + n - 1] = False
    return ways
```

This is the **choose, explore, unchoose** template again. Choose: write the column and set three marks. Explore: the next row. Unchoose: clear the three marks. We do not clear `colOf[r]`: the next try in the same row writes over it, and rows below `r` are never read before they are written.

Why is the count right? Every leaf is a safe board, and every safe board is a leaf. Take any safe board: in each row its column is tried, and it passes the check, because no earlier queen attacks it. So the search walks down its path to a leaf. A column we skip is attacked by an earlier queen, so no safe board can have it.

Why is the saved board the first in dictionary order? The loop tries the columns of row `r` from left to right, and by the promise all boards below column `c` are found before the loop moves to `c + 1`. So the leaves are reached in dictionary order of their column lists. The first leaf reached is the first board.

Why may we trust the smaller calls? Look at the number of empty rows, `n − r`. A call only makes calls with one empty row fewer, and after `n` steps we reach the base case. Each unchoose puts the arrays back exactly as they were, so the next call starts from the same marks the promise needs. That is induction again.

#### The recursion tree for size 4

Each node shows the columns so far, from 1 as in the output. A node with no children below it is a dead end: every column of its next row is attacked.

```text
f(0) []
  f(1) [1]
    f(2) [1 3]            dead: row 2 has no safe column
    f(2) [1 4]
      f(3) [1 4 2]        dead: row 3 has no safe column
  f(1) [2]
    f(2) [2 4]
      f(3) [2 4 1]
        f(4) [2 4 1 3]    leaf: the first board
  f(1) [3]
    f(2) [3 1]
      f(3) [3 1 4]
        f(4) [3 1 4 2]    leaf
  f(1) [4]
    f(2) [4 1]
      f(3) [4 1 3]        dead
    f(2) [4 2]            dead
```

The tree has 17 calls and 2 leaves. Without any check, a tree that puts a queen anywhere in every row would have `1 + 4 + 16 + 64 + 256 = 341` calls. The checks cut it to 17.

#### The stack frames, step by step

Here is size 3, the second size of the first sample, as the call stack sees it. Rows and columns are from 0, as in the code. `colOf` and the three arrays are **shared** by the whole search.

```text
f(r=0)              c = 0: safe, place (0,0): col 0, d1[0], d2[2] marked
  f(r=1)              c = 0: column used; c = 1: d2[2] used; c = 2: safe, place (1,2)
    f(r=2)              c = 0: column used; c = 1: d1[3] used; c = 2: column used; returns 0
  f(r=1)              clear (1,2); loop ends, returns 0
f(r=0)              clear (0,0); c = 1: safe, place (0,1)
  f(r=1)              c = 0: d1[1] used; c = 1: column used; c = 2: d2[1] used; returns 0
f(r=0)              clear (0,1); c = 2: safe, place (0,2)
  f(r=1)              c = 0: safe, place (1,0)
    f(r=2)              c = 0: column used; c = 1: d2[3] used; c = 2: column used; returns 0
  f(r=1)              clear (1,0); c = 1: d1[2] used; c = 2: column used; returns 0
f(r=0)              clear (0,2); loop ends, returns 0
```

The main function prints `0`, and since no board was saved, `none`. Six calls, no leaf. Every clear sits right after its call, so when the top call returns, all three arrays are false again, ready for the next size.

> **Note:** The arrays are made fresh for each size in the main function. If you reuse one set of arrays for all sizes, they are still correct after a full search, because every mark was cleared. But the sizes differ, and an array of size `2n − 1` for `n = 4` is too small for `n = 10`. Make them per size.

#### A wrong turn worth seeing

The first mistake is to **forget one diagonal**. Columns and `r + c` are checked, but there is no array for `r − c`. Try size 2. Row 0 takes column 0. Row 1 tries column 0 (column used), then column 1: column free, `r + c = 2`, not marked. It is placed, and the board `1 2` is counted. But the queens at `(0, 0)` and `(1, 1)` sit on one diagonal going down to the right: both have `r − c = 0`. The program prints `1` and `1 2` for size 2, and `23` boards for size 5 instead of 10. **Lesson: a queen has four lines of attack. One per row is built in, and the other three each need their own mark.**

The second mistake is the **diagonal index**. A learner writes `d2[r − c]`, sees a negative index, and "fixes" it with `abs(r − c)`. Now the index stays inside the array, and the program does not crash. But `r − c = 1` and `r − c = −1` are two different diagonals, and `abs` puts them on one mark. Look at the board `2 4 1 3` in the table above: its values of `r − c` are `−1, −2, 2, 1`, and with `abs` they become `1, 2, 2, 1`, so the board looks attacked twice. Both boards of size 4 are lost and the program prints `0`. **Lesson: a shift keeps different values different; `abs` does not. Use `r − c + n − 1`.**

The third mistake is a **shortcut from memory**. "Boards smaller than 4 have no answer, so print `0` and `none` for `n < 4`." It is true for 2 and 3, and it is wrong for 1, where one queen is one board. **Lesson: when you add a special case, test the smallest input against it. Here the plain search already gives the right answer for every small size, so the shortcut buys nothing.**

The last one is not wrong, only slow: **checking at the end**. The lesson compared it already, and here is the full table for our sizes. The middle column is a search that keeps one queen per column but ignores diagonals until the end, as the brute does.

| n | boards | calls, check at every step | calls, columns only | calls, check only at the end |
|---|---|---|---|---|
| 4 | 2 | 17 | 65 | 341 |
| 6 | 4 | 153 | 1957 | 55987 |
| 8 | 92 | 2057 | 109601 | 19173961 |
| 10 | 724 | 35539 | 9864101 | 11111111111 |

For size 10 the full check needs 35539 calls; the columns-only search needs almost ten million, and the end-only search more than eleven billion. **Lesson: every rule you can test early is a factor you remove from the tree.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `r == n`, and does it return `1`? Yes.
- Is the first board saved only when nothing is saved yet? Yes, later leaves must not overwrite it.
- Do the columns go from `0` up to `n − 1`, left to right? Yes, that is what makes the first leaf the first board.
- Are all three marks checked before placing? Yes: `colUsed[c]`, `d1[r + c]`, `d2[r − c + n − 1]`.
- Is the shift `+ n − 1`, and are `d1` and `d2` of size `2n − 1`? Yes.
- Are all three marks cleared right after the call? Yes.
- Are the arrays made fresh for every size? Yes.
- Is the board printed from 1, and is `none` printed when the count is 0? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, sizes 1 and 3. The frames show the one queen of size 1 reaching the leaf, then the queens of size 3 trying their columns and running into dead ends, until the count of 0 is printed.

[[visual:queens-dry-run]]

### What is the time complexity?

Count the calls of the pruned tree: 17 for size 4, 2057 for size 8, 35539 for size 10. Each call runs a loop of `n` columns with three lookups each, so the work is about `n` times the number of calls: for size 10 about 355000 steps, and ten such sizes stay well under a second even in Python. There is no simple formula for the size of the pruned tree; it grows much more slowly than `n!` but still exponentially. So the time complexity is `O(T · n)` per size, where `T` is the number of calls in the pruned tree. The counts themselves have no known simple formula, which is the reason we search.

### What is the space complexity?

Three arrays of `n` and `2n − 1` booleans, the column list, and at most `n + 1 = 11` frames on the stack: `O(n)`. The saved first board is `n` more numbers.

### Interesting observations

- The counts for sizes 1 to 10 are `1, 0, 0, 2, 10, 4, 40, 92, 352, 724`. Size 6 has fewer boards than size 5: there is no smooth pattern.
- Every board has a **mirror** board, read with the columns reversed (`c` becomes `n − 1 − c`). For size 4, `2 4 1 3` and `3 1 4 2` are mirrors. So for `n > 1` the count is always even.
- The first board of size 5 starts in column 1 (`1 3 5 2 4`), but the first board of sizes 4 and 6 starts in column 2.
- The two diagonal arrays have `2n − 1` places, but an `n × n` board has `2n − 1` diagonals of each kind, so not one place is wasted.

### Common mistakes

- Forgetting the `r − c` (or the `r + c`) array: attacked boards are counted.
- Using `abs(r − c)` as the index: two diagonals share one mark and boards are lost.
- Using `r − c` without the shift: a crash in Java, undefined behaviour in C++, and in Python a silent read from the end of the list.
- Hard-coding `n < 4` as "no answer": wrong for `n = 1`.
- Overwriting the saved board at every leaf: the last board is printed, not the first.
- Printing columns from 0: the output uses columns 1 to `n`.
- Reusing arrays sized for a smaller board for a bigger one.

### Edge cases our tests check

Size 1 alone and three times in a row; sizes 2 and 3 (`none`); size 4, whose first board does not start in column 1; size 5, whose first board does; sizes 6 and 5 together; size 8; size 9 followed by size 2; all sizes from 1 to 10 in one file; and ten boards of size 10, the most work.

### Interview follow-ups

- "Do it with bitmasks." Keep three integers instead of three arrays: the attacked columns, and the two diagonals shifted by one place per row. The safe columns of a row are one `~(cols | left | right)` away, and the lowest set bit gives the next column. The lesson shows this version; it handles `n = 14` comfortably.
- "Some cells are blocked and may not hold a queen." Add one more check before placing. That is the problem `queens-with-blocked-cells` of this chapter.
- "Print every board." Replace "save the first leaf" by "print every leaf". For size 10 that is only 724 lines.
- "Halve the work with the mirror." Try only the left half of the columns in row 0 and double the count, with care for the middle column when `n` is odd.
- "Is there a board for every size?" Yes for every `n ≥ 4`, and there is even a direct construction. But it gives one board, not the first one, and not the count.

**Reflection: the three mark arrays turn "is this queen attacked?" into three lookups, and that check at every row is what shrinks eleven billion calls to thirty-five thousand; the shift `r − c + n − 1` is the small detail that keeps it correct.**
