## Problem

**Given an `n` by `m` wall of book numbers, sort every slant (a line of cubbies going down and to the right, where `i - j` is fixed) in increasing order from its top end to its bottom end, and print the wall.**

```
Input:
3 4
9 4 7 2
6 8 1 5
3 5 2 6

Output:
2 1 5 2
5 8 4 7
3 6 9 6
```

The main slant holds `9, 8, 2` and becomes `2, 8, 9`. The slant that starts at row 1, column 2 holds `4, 1, 6` and becomes `1, 4, 6`. The slant `7, 5` becomes `5, 7`, the slant `6, 5` becomes `5, 6`, and the 2 corner slants have 1 book each, so they stay.

## Understand The Problem

Let's not jump to code. The whole problem is about one question: **which cubbies belong together?** Once that is clear, the rest is "sort a list", which every language does for us.

A slant goes down 1 row and right 1 column at every step. So along a slant, `i` grows by 1 and `j` grows by 1, and their difference `i - j` never changes. That difference is the name of the slant. Here is Sample 1 with `i - j` written in every cubby (rows and columns counted from 0, as in the code):

| i - j | col 0 | col 1 | col 2 | col 3 |
|---|---|---|---|---|
| row 0 | 0 | -1 | -2 | -3 |
| row 1 | 1 | 0 | -1 | -2 |
| row 2 | 2 | 1 | 0 | -1 |

All the 0s form the main slant, all the -1s form the slant just above it, and so on. The values run from `-(m - 1)` in the top-right corner to `n - 1` in the bottom-left corner, so there are `n + m - 1` slants. For Sample 1 that is `3 + 4 - 1 = 6` slants.

The other direction, down and to the **left**, keeps `i + j` fixed. Those lines are called anti-diagonals. They are the classic mix-up in this problem, because both kinds of lines look like "diagonals" on paper.

> **Note:** In an interview, say out loud which diagonal you mean before you write any code: "top-left to bottom-right, so `i - j` is constant". Half of the wrong answers to this problem sort the right numbers along the wrong lines.

The shape of the solution, before we know it:

```
read n, m and the wall -> for every slant: take its numbers, sort them, put them back -> print the wall
```

### Questions about the input

- How big is the wall? **At most `2 · 10^5` cubbies in all,** with `n · m ≤ 2 · 10^5`. Either side can be as long as `2 · 10^5`, when the other side is 1.
- How big is a number? **From 1 to `10^6`.** It fits in an `int` with plenty of room, and nothing is ever added, so no overflow is possible.
- Can numbers repeat? **Yes,** even on the same slant. Equal numbers simply sit next to each other after sorting.
- Can the wall be a single row or a single column? **Yes.** Then every slant has 1 cubby and nothing moves.

### Questions about the output

- What is printed? **The whole wall, `n` lines of `m` numbers,** in the same layout as the input.
- Is the answer unique? **Yes.** A list has only 1 sorted order (equal numbers are equal, so swapping them changes nothing visible).
- Does any book leave its slant? **Never.** The multiset of numbers on each slant stays the same; only their order along the slant changes.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's sort a few walls by hand.

**Example 1:** Sample 1, the 3 by 4 wall `9 4 7 2 / 6 8 1 5 / 3 5 2 6` → `2 1 5 2 / 5 8 4 7 / 3 6 9 6`.

**Why this example?** It has slants of every length from 1 to 3, and both kinds of starts: slants that start in the left column (`i - j ≥ 0`) and slants that start in the top row (`i - j < 0`). A solution that forgets one kind of start fails here.

**Example 2:** the 1 by 5 wall `5 3 9 1 4` → `5 3 9 1 4`.

**Why this example?** With 1 row, the next cubby `(i + 1, j + 1)` never exists, so every slant has 1 cubby. The output equals the input. A reader who thinks "sort the rows" would print `1 3 4 5 9`, which is wrong.

**Example 3:** the 4 by 2 wall `7 7 / 3 1 / 6 9 / 8 2` → `1 7 / 3 7 / 2 9 / 8 6`.

**Why this example?** It is a tall, narrow wall, so most slants start in the left column. It has 2 books with the number 7 that look like a tie but sit on different slants (`i - j = 0` and `i - j = -1`), so they never meet. And the slant `3, 9` is already sorted, so it must not change.

**Example 4:** the 4 by 4 wall `16 15 14 13 / 12 11 10 9 / 8 7 6 5 / 4 3 2 1`.

**Why this example?** Every slant is in decreasing order, so every slant with 2 or more cubbies must be fully reversed. The main slant `16, 11, 6, 1` becomes `1, 6, 11, 16`. This is the worst case for any method that moves books one step at a time.

Let's start from the bottom-left corner and sort Example 1 by hand, 1 slant at a time. We name each slant by `i - j` and by its first cubby (0-based).

- `i - j = 2`, starts at `(2, 0)`: only the book 3. It stays.
- `i - j = 1`, starts at `(1, 0)`: cells `(1, 0), (2, 1)` hold `6, 5`. Sorted: `5, 6`. Write 5 into `(1, 0)` and 6 into `(2, 1)`.
- `i - j = 0`, starts at `(0, 0)`: cells `(0, 0), (1, 1), (2, 2)` hold `9, 8, 2`. Sorted: `2, 8, 9`.
- `i - j = -1`, starts at `(0, 1)`: cells `(0, 1), (1, 2), (2, 3)` hold `4, 1, 6`. Sorted: `1, 4, 6`.
- `i - j = -2`, starts at `(0, 2)`: cells `(0, 2), (1, 3)` hold `7, 5`. Sorted: `5, 7`.
- `i - j = -3`, starts at `(0, 3)`: only the book 2. It stays.

Reading the wall row by row now gives `2 1 5 2`, `5 8 4 7`, `3 6 9 6`, the expected output.

Observations:

- **The slants do not overlap.** Every cubby has exactly 1 value of `i - j`, so it is on exactly 1 slant. Sorting one slant never disturbs another, and the order in which we handle the slants does not matter.
- **Every slant starts on the border.** Walk a slant backwards, up and to the left, and you hit row 0 or column 0. So the starts are exactly the cells of the left column, `(i, 0)`, plus the cells of the top row, `(0, j)` with `j ≥ 1`. The corner `(0, 0)` is counted once.
- **The length of a slant is fixed by its start.** From `(si, sj)` we can take `min(n - si, m - sj)` steps before leaving the wall: we run out of rows after `n - si` cells and out of columns after `m - sj` cells.
- **A slant is just a list.** Copy it out, sort the list, copy it back in the same order of cells. Nothing about the grid matters once the list is out.

**A wrong turn first.** The picture "diagonal" makes many of us think of `i + j`, because the anti-diagonal from the top-right corner to the bottom-left corner is the other famous diagonal of a square. Grouping by `i + j` on Example 1 puts `(0, 1)` and `(1, 0)` together: `4` and `6`. That line goes down and to the left. Sorting it keeps `4, 6`, but it also sorts the line `(0, 2), (1, 1), (2, 0)` holding `7, 8, 3` into `3, 7, 8`, and the top-left cell stays 9. The output starts with `9`, while the answer starts with `2`. **But this gives the wrong answer!** **Lesson: check the direction with 2 neighbouring cells. Down-right means `(i, j)` and `(i + 1, j + 1)`, and the quantity they share is `i - j`, not `i + j`.**

**A second wrong turn.** Someone gets the direction right and loops "for each row `i`, sort the slant starting at `(i, 0)`". On Example 1 this sorts the slants `i - j = 2, 1, 0`. The slants starting at `(0, 1)`, `(0, 2)` and `(0, 3)` are never touched, so the slant `4, 1, 6` stays as it is, and row 0 prints `2 4 7 2` instead of `2 1 5 2`. **But this gives the wrong answer!** On a square wall it can feel complete, because the main slant is covered and the picture looks symmetric. **Lesson: count the slants. There are `n + m - 1` of them, and a loop with only `n` starts misses `m - 1`.**

### Brute force

The plainest way follows the definition word for word: for every name `d` of a slant, find the cells with `i - j = d`, sort their numbers, and put them back.

```
for d = -(m - 1) .. n - 1:
    vals = []
    for every cell (i, j) in row order:
        if i - j == d: vals.append(g[i][j])
    sort vals
    t = 0
    for every cell (i, j) in row order:
        if i - j == d: g[i][j] = vals[t]; t += 1
print g
```

It is correct. Row order meets the cells of a slant from the top: on a slant, a smaller `i` means an earlier row. So the first cell we meet gets the smallest number, which is exactly "increasing going down".

How slow is it? For each of the `n + m - 1` slants it scans all `n · m` cells, twice. On a wall of 2 rows and 100000 columns that is about `100001 · 2 · 200000 ≈ 4 · 10^10` steps. In C++ that runs for well over 10 seconds against a 1 second limit. On a square 447 by 447 wall it would pass, because there are only 893 slants. That is the trap: **this brute force is only slow on long, thin walls,** so a test with a thin wall is what exposes it.

Where is the waste? To find the cells of 1 slant, the brute force looks at every cell of the wall, although we already know exactly where the slant goes: from its start, 1 step down and 1 step right at a time. And every cell is on 1 slant only, so looking at it once per slant is `n + m - 1` times too many.

**What about sorting in place with bubble sort?** Some solutions skip the copy and run bubble sort directly along the slant, swapping `g[i][j]` with `g[i + 1][j + 1]`. That costs O(L^2) for a slant of length `L`. It sounds slow, but here it is not a real problem: a slant is at most `min(n, m)` long, and `min(n, m) ≤ 447` when `n · m ≤ 2 · 10^5`. Over all slants that is about `447^3 / 3 ≈ 3 · 10^7` comparisons, which C++ does in a fraction of a second. It is still worth knowing why: **the length of a diagonal is bounded by the shorter side,** so the square case is the worst case for the length of a slant and the thin case is the worst case for the number of slants.

### Optimal

Visit every slant once, walking only its own cells.

**Step 1: list the starts.** The left column from the bottom up, `(n - 1, 0), (n - 2, 0), ..., (0, 0)`, then the top row from left to right, `(0, 1), (0, 2), ..., (0, m - 1)`. That is `n + m - 1` starts, one per slant, ordered from the bottom-left corner to the top-right corner.

**Step 2: for each start `(si, sj)`, find the length.** `k = min(n - si, m - sj)`. The cells are `(si + t, sj + t)` for `t = 0, 1, ..., k - 1`.

**Step 3: copy, sort, write back.** Copy the `k` numbers into a list `vals`, sort it, and write `vals[t]` into `(si + t, sj + t)`. The smallest number goes to `t = 0`, the top end.

**Step 4: print the wall row by row.**

Let's walk Example 3, the 4 by 2 wall `7 7 / 3 1 / 6 9 / 8 2`. The starts are `(3, 0), (2, 0), (1, 0), (0, 0), (0, 1)`: that is `4 + 2 - 1 = 5` slants.

| start | k | cells | numbers | sorted |
|---|---|---|---|---|
| (3, 0) | 1 | (3, 0) | 8 | 8 |
| (2, 0) | 2 | (2, 0), (3, 1) | 6, 2 | 2, 6 |
| (1, 0) | 2 | (1, 0), (2, 1) | 3, 9 | 3, 9 |
| (0, 0) | 2 | (0, 0), (1, 1) | 7, 1 | 1, 7 |
| (0, 1) | 1 | (0, 1) | 7 | 7 |

The lengths come from the formula: for `(2, 0)`, `min(4 - 2, 2 - 0) = 2`; for `(0, 0)`, `min(4, 2) = 2`, because the wall has only 2 columns. The wall becomes `1 7 / 3 7 / 2 9 / 8 6`, which matches.

> **Note:** The length formula `min(n - si, m - sj)` is where off-by-one errors hide. Check it on the 2 corner slants: the start `(n - 1, 0)` gives `min(1, m) = 1` and the start `(0, m - 1)` gives `min(n, 1) = 1`. Both corners are slants of length 1, as they should be.

**C++.**

```cpp
vector<pair<int, int>> starts;
for (int i = n - 1; i >= 0; i--) starts.push_back({i, 0});
for (int j = 1; j < m; j++) starts.push_back({0, j});
vector<int> vals;
for (auto [si, sj] : starts) {
    int k = min(n - si, m - sj);
    vals.assign(k, 0);
    for (int t = 0; t < k; t++) vals[t] = g[si + t][sj + t];
    sort(vals.begin(), vals.end());
    for (int t = 0; t < k; t++) g[si + t][sj + t] = vals[t];
}
```

The vector `vals` is reused for every slant, so the program allocates memory only a few times. `vals.assign(k, 0)` resizes it to the length of the current slant.

**Java.**

```java
int[] vals = new int[Math.min(n, m)];
for (int s = 0; s < cnt; s++) {
    int si = startI[s], sj = startJ[s];
    int k = Math.min(n - si, m - sj);
    for (int t = 0; t < k; t++) vals[t] = g[si + t][sj + t];
    Arrays.sort(vals, 0, k);
    for (int t = 0; t < k; t++) g[si + t][sj + t] = vals[t];
}
```

`Arrays.sort(vals, 0, k)` sorts only the first `k` places, so one buffer of size `min(n, m)`, the longest possible slant, serves every slant. In Java, `g[si + t]` is a reference to a row array, and reading `g[si + t][sj + t]` jumps to a new row at every step. That is fine here, because a slant has at most 447 cells.

**Why is it correct?** Every cell `(i, j)` lies on exactly 1 slant, the one with name `i - j`, and that slant has exactly 1 start on the border: step back `min(i, j)` times to reach `(i - min(i, j), j - min(i, j))`, which is in row 0 or column 0. Our list of starts contains every border cell of the left column and the top row exactly once, so every slant is processed exactly once, and every cell is rewritten exactly once. Each slant keeps the same numbers (we only reorder `vals`), and after writing back, `g[si + t][sj + t] = vals[t]` with `vals` sorted, so the numbers increase going down. That is exactly what the statement asks.

**Another way: group by `i - j` in 1 pass.** Keep `n + m - 1` lists, indexed by `i - j + (m - 1)` so that the index is never negative. Scan the wall once in row order and append each number to its list. Sort every list. Scan the wall again in row order and take the next number from the list of each cell. This is the "bucket" version: it touches every cell twice, and it is also O(n · m · log). It uses O(n · m) extra memory for the lists, while the walking version needs only 1 buffer of length `min(n, m)`. Both are good; the walking version is closer to the lesson's diagonal traversal, and the bucket version is easier to get right when the line is defined by a formula you cannot walk easily.

**Complexity boxes.** The brute force is O((n + m) · n · m). Can we avoid sorting? Not in general: if the wall is 1 long slant (a square with only the main diagonal interesting), the task contains sorting a list, which needs O(L log L) comparisons. Sorting each slant of length `L` costs O(L log L), and the slant lengths add up to `n · m`, so the total is O(n · m · log(min(n, m))). Reading and printing the wall is O(n · m) anyway. For numbers up to `10^6` a counting sort could even remove the log, but it is not needed at these sizes.

## Writing The Solution

The idea is short, so the code is short. Sanity checks first:

- Are there exactly `n + m - 1` starts, with `(0, 0)` listed once?
- Is the slant length `min(n - si, m - sj)`, not `min(n, m)`?
- Does the walk use `(si + t, sj + t)`, both indexes growing?
- Is `vals` sorted in increasing order and written back from `t = 0`, the top end?
- Is the wall printed row by row, with single spaces and no space at the end of a line?
- Is the input read fast, and is the output built in 1 string?

**About the input size.** The largest tests have `2 · 10^5` numbers in the input and `2 · 10^5` numbers in the output, about 600 KB each. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the output in 1 string before printing it. Printing `2 · 10^5` numbers one `cout` at a time works too, but it is slower for no reason.

**Store the wall the way it is shaped.** `vector<vector<int>>` in C++ and `int[][]` in Java mirror the rows of the wall. For a wall of 1 row and `2 · 10^5` columns that is 1 long row; for `2 · 10^5` rows and 1 column it is `2 · 10^5` tiny rows, which costs some memory per row but stays far below 256 MB. The C reference keeps the whole wall in 1 flat array with `g[i * m + j]`, which avoids that overhead.

**Test it against the brute force.** A small stress test is the quickest way to trust the starts and the lengths. Make random walls with `n` and `m` from 1 to 6, run the fast solution and the bucket brute force, and stop at the first difference. Such a loop finds the "left column only" bug at once on any wall with `m ≥ 2`, finds a wrong length formula on the first non-square wall, and finds `i + j` almost always. Make sure the loop includes walls with 1 row and walls with 1 column; they are the cases where `min(n - si, m - sj)` is decided by the short side.

[[code-tabs]]

The C++ and Java code match step by step: read the wall, list the starts, walk each slant, sort, write back, print. The Python version builds the slant with a generator expression and `sorted`. The C version computes each start from 1 counter `s`, using `si = n - 1 - s` for the first `n` slants and `sj = s - n + 1` after that, and sorts with `qsort`. JavaScript copies each slant into an `Int32Array`, whose `sort` compares numbers by value, not as text.

## Testing / Reflection

Let's run the code on Sample 1. We watch the 6 slants being sorted, from the bottom-left corner to the top-right corner, and then the 3 rows being printed.

[[visual:slant-sort-dry-run]]

The slants become `3`, then `5 6`, then `2 8 9`, then `1 4 6`, then `5 7`, then `2`. The printed rows are `2 1 5 2`, `5 8 4 7` and `3 6 9 6`.

**Time complexity:** every cell is copied out once and written back once, plus the sorting: O(n · m · log(min(n, m))) in all. For `2 · 10^5` cells that is a few million simple steps. The brute force needs up to about `4 · 10^10` on a thin wall.

**Space complexity:** O(n · m) for the wall itself, plus O(min(n, m)) for the buffer `vals`. The bucket version needs O(n · m) extra.

Interesting observations:

- **A diagonal has a name.** `i - j` for down-right, `i + j` for down-left. Once you know the name, grouping, counting or sorting along diagonals is the same as along rows.
- **Diagonals start on 2 sides.** The left column and the top row together give `n + m - 1` starts. Forgetting one side is the most common bug in diagonal loops.
- **The length is bounded by the short side.** `min(n - si, m - sj) ≤ min(n, m)`. A thin wall has many tiny slants; a square wall has fewer, longer ones.
- **Disjoint pieces can be solved one by one.** The slants share no cells, so each one is an independent small problem. The same thinking works for rows, columns, rings of a spiral and blocks of a grid.
- **Equal numbers do not need special care.** Sorting puts them side by side, and the output is the same whichever copy goes first.

How we tested it:

- The brute force, bucketing by `i - j`, checked every small test.
- Walls with 1 row and with 1 column check that nothing moves when every slant has 1 cubby.
- Walls where the slants from the left column are already sorted, but the slants from the top row are reversed, catch the "left column only" loop.
- Walls where every slant is decreasing catch a decreasing sort and also `i + j`, because there every anti-diagonal holds equal numbers and sorting it changes nothing.
- A 1 by `2 · 10^5` wall, a 2 by `10^5` wall and a 4 by `5 · 10^4` wall catch the brute force that scans the whole wall for every slant.
- Walls full of numbers near `10^6` make the longest output lines.

Common mistakes:

- Grouping by `i + j`, the anti-diagonals.
- Sorting in decreasing order, or writing the sorted list back from the bottom end.
- Starting slants only from the left column, or only from the top row.
- Listing `(0, 0)` twice, which is harmless for the answer but shows the start list is not understood; or using `min(n, m)` as the length of every slant, which walks off the wall.
- Scanning the whole wall once per slant, which is fine on a square and far too slow on a thin wall.

Related problems in this chapter: `zigzag-diagonal-print` (walking the anti-diagonals `i + j` in alternating directions), `rotate-layer-k-steps` (another grid split into independent pieces, there the rings, each turned on its own) and `spiral-cell-value-query` (rings again, counted with a formula instead of walked).

Interview follow-ups:

- **What if the slants must be sorted decreasing, or the anti-diagonals instead?** Change the comparison, or name the line by `i + j` and start from the top row and the right column.
- **What if the numbers are small, say 1 to 100?** Use a counting sort per slant: count how many times each number appears, then write the numbers back in order. That removes the log factor.
- **What if you must not use extra memory at all?** Sort in place along the slant with an index map: position `t` of the slant is `g[si + t][sj + t]`, so any in-place sort (insertion sort, heap sort) works by treating that as an array. Heap sort keeps it O(L log L) with O(1) extra space.
- **What if the wall is too big to fit in memory, and arrives row by row?** Each slant is spread over many rows. Keep 1 list per slant as the rows arrive, sort them at the end, then print the rows again by taking the next number from each list. That is the bucket version, and it needs the whole wall's worth of memory anyway.
- **What if the question is only "is every slant already sorted?"** Then no sorting is needed: check `g[i][j] ≤ g[i + 1][j + 1]` for every cell that has a down-right neighbour. That is O(n · m).

**Revision card:** a slant is named by `i - j`; its start is `(i, 0)` or `(0, j)`, `n + m - 1` in all; from `(si, sj)` walk `min(n - si, m - sj)` cells, copy, sort, write back; O(n · m · log); never `i + j`, never only one side of starts, never one full scan per slant.

**When a grid task works along diagonals, first find the quantity that stays fixed along the line, then list where each line starts: every line becomes a plain array you already know how to handle.**
