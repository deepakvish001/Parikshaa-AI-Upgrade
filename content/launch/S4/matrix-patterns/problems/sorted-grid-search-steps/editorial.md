## Problem

**A rack of `n` shelves and `m` slots holds numbers that never go down along a row (left to right) or down a column (top to bottom). For each request `x`, follow the walk from the top-right corner (stop on equal, step left on larger, step down on smaller) and print where it stops, or `NOT FOUND` if it leaves the rack.**

```
Input:
4 5
1 2 4 4 9
2 4 4 6 10
3 5 7 8 12
6 7 8 10 14
2
4 11

Output:
1 4
NOT FOUND
```

For 4, the walk starts at 9 (shelf 1, slot 5). 9 is larger than 4, so it steps left onto slot 4, which holds 4: it stops at `1 4`. For 11, it meets 9 and 10 (smaller, down twice), then 12 (larger, left), then 8 and 10 (smaller, down twice), and it walks off the bottom of the rack: `NOT FOUND`.

## Understand The Problem

Let's not jump to code. First let's read the input shape and the walk rules slowly, because the walk is part of the question, not only a tool.

The input is a grid with `n` rows and `m` columns, then `q`, then `q` requests on 1 line. The grid has a special shape: **every row is sorted left to right, and every column is sorted top to bottom**, both non-decreasing. Equal neighbours are allowed. Look at the sample: row 1 is `1 2 4 4 9` (4 twice), and column 3 is `4 4 7 8` (4 twice again).

The output is 1 line per request: 2 numbers (shelf, slot, both from 1) or the text `NOT FOUND`.

Why does the statement spell out the walk? Because the same `x` can sit in many cartons. In the sample, 4 is at `1 3`, `1 4`, `2 2` and `2 3`. If the question were "print any cell with `x`", there would be 4 right answers and the checker would need to be clever. Instead the statement fixes the walk, so the answer is **the cell where this exact walk stops**. Only `1 4` is correct for 4.

The shape of the solution, before we know it:

```
read grid -> for each x: r = 0, c = m - 1 -> while inside: equal? stop. larger? c--. smaller? r++ -> print r + 1, c + 1 or NOT FOUND
```

> **Note:** When a problem defines a process ("walk like this"), your output must match that process exactly, even if another method also finds `x`. A correct "find any copy" answer can still be a wrong answer here.

### Questions about the input

- How big is the grid? **At most 10^5 cells,** with `n` and `m` each at most 1000. So it may be 1 row of 1000, 1000 rows of 1 column, or about 316 by 316.
- How many requests? **Up to 10^5.** That is the number that decides the speed.
- How big are the numbers? **From 0 to 10^9.** They fit in a 32-bit `int`, but nothing is added, so no overflow worry. Our code uses `long long` / `long` only to be safe.
- Can numbers repeat? **Yes,** in rows and in columns. This is the whole point of the walk rule.

### Questions about the output

- Is there always 1 answer per request? **Yes:** either the cell where the walk stops, or `NOT FOUND`.
- Is the answer unique? **Yes.** The walk has no choices, so it always ends in the same place.
- Are shelves and slots printed from 1? **Yes.** Inside the code we use 0-based `r` and `c` and print `r + 1` and `c + 1`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the sample rack above, requests `4 11` → `1 4`, `NOT FOUND`.

**Why this example?** It has a repeated number (4 sits in 4 cells) and a missing number (11) that makes the walk turn several times before it leaves the rack. It shows both kinds of moves and both endings.

**Example 2:** rack `2 2 2 / 2 2 5 / 2 5 5`, requests `2 5 1 6` → `1 3`, `2 3`, `NOT FOUND`, `NOT FOUND`.

**Why this example?** 2 is the corner itself, so the walk stops at once. 1 is smaller than everything, so the walk leaves through the **left** side. 6 is larger than everything, so it leaves through the **bottom**. Both exits must print `NOT FOUND`.

**Example 3:** 1 shelf `1 3 3 3 7`, requests `3 7 4` → `1 4`, `1 5`, `NOT FOUND`.

**Why this example?** 3 is in slots 2, 3 and 4. A binary search with `lower_bound` finds slot 2, but the walk comes from the right and meets slot 4 first. This one test separates the walk from a row search.

Let's hand-run Example 1 for `x = 11`, starting from index 0 inside the code (shelf 1 is `r = 0`, slot 5 is `c = 4`):

- `r = 0, c = 4`: 9. Smaller than 11, so `r = 1`.
- `r = 1, c = 4`: 10. Smaller, so `r = 2`.
- `r = 2, c = 4`: 12. Larger, so `c = 3`.
- `r = 2, c = 3`: 8. Smaller, so `r = 3`.
- `r = 3, c = 3`: 10. Smaller, so `r = 4`.
- `r = 4` is not a shelf (there are 4, indices 0 to 3). The walk left the rack: `NOT FOUND`.

6 cells looked at, out of 20. Is 11 really missing? Scan by eye: no 11 anywhere. The walk was right, and it never looked at most of the rack.

Observations:

- **At the top-right corner the 2 moves go in opposite directions.** Left makes the number smaller or equal; down makes it larger or equal. So a comparison with `x` tells us which way is useful.
- **"Larger" removes a whole column.** If `a[r][c] > x`, then every cell below it in column `c` is at least `a[r][c]`, so also larger than `x`. Column `c` (from row `r` down) cannot hold `x`.
- **"Smaller" removes a whole row.** If `a[r][c] < x`, then every cell to its left in row `r` is at most `a[r][c]`, so also smaller than `x`. Row `r` (from column `c` leftwards) cannot hold `x`.
- **Each step removes a row or a column,** so there are at most `n + m` steps.

### Brute force

The plain way ignores the order: look at every cell.

```
for each x:
    for r = 0 to n - 1:
        for c = m - 1 down to 0:
            if a[r][c] == x: answer = (r + 1, c + 1), stop both loops
    if nothing found: NOT FOUND
```

Notice the order of the scan: rows from the top, each row from the **right**. That order finds the same cell as the walk (we prove why in the Optimal part). So this brute force is correct, and it is our `brute.py`.

How slow is it? In the worst case it reads all `n · m` cells for each request: 10^5 cells for each of 10^5 requests is **10^10 checks**. Even a fast language does about 10^9 simple checks per second, so that is about 10 seconds against a 1 second limit. It is slowest exactly when `x` is missing or sits only in the bottom rows, and our tests ask for such numbers again and again.

> **Note:** "Many queries on 1 fixed grid" is a signal. The cost is (cost per query) × q, so a per-query cost of `n · m` is almost never fine. Look for a per-query cost like `n + m` or `log`.

### Optimal

The walk in the statement is itself the fast method. We only need to trust it and code it carefully.

Why is it correct? Think of the part of the rack that can still hold `x`. At the start, that is the whole rack, and we stand at its top-right corner. Each step keeps this true:

- If `a[r][c] == x`, we found it.
- If `a[r][c] > x`, every cell in column `c` at row `r` or below is at least `a[r][c]`, so larger than `x`. Drop that column: `c--`. We are again at the top-right corner of what is left.
- If `a[r][c] < x`, every cell in row `r` at column `c` or to the left is at most `a[r][c]`, so smaller than `x`. Drop that row: `r++`. Again at the top-right corner of what is left.

If the part that is left becomes empty (`r == n` or `c == -1`), `x` was never in it, so `NOT FOUND` is the truth.

Which copy of `x` does it stop at? The walk only moves down from row `r` when row `r` has no `x` left of `c`, and the cells to the right of `c` were dropped because they are larger than `x`. So it never leaves a row that holds `x`. In the first row (from the top) that holds `x`, it moves left over the larger numbers and stops at the first `x` it meets from the right. **The walk stops at the rightmost `x` of the first row that holds `x`.** That is why the brute force above (rows from the top, each from the right) gives the same answer, and why `lower_bound` (leftmost copy) does not.

Let's check with Example 1 and `x = 4`. Row 1 is `1 2 4 4 9`; it is the first row with a 4, and its rightmost 4 is in slot 4. The walk: 9 is larger, left; 4, stop at `1 4`. Same.

Now the tempting wrong turns.

The first is to **start at the top-left corner**. It feels natural: arrays start at index 0. But at `a[0][0]` both moves (right and down) make the number larger or equal. If `a[0][0] < x`, you cannot tell which way `x` is. A learner then walks right while the number is smaller, and goes down otherwise. On Example 1 with `x = 4`, it goes 1, 2, then 4 in slot 3 and prints `1 3`. **But this gives the wrong answer!** The walk asked for stops at `1 4`. And on a rack like `1 5 9 / 2 6 9 / 3 7 9` with `x = 3`, the top-left walk goes right to 5, which is larger, then down the middle column, and never comes back to the 3 in the bottom-left: `NOT FOUND` for a number that is there. The lesson: pick a corner where the 2 moves go in **opposite** directions. Top-right and bottom-left both work; top-left and bottom-right do not.

The second wrong turn is to **binary search every row**. It is fast enough, `n · log m` per request, and it finds the right row. But `lower_bound` returns the leftmost copy, so on Example 3 it prints `1 2` for 3 instead of `1 4`. You could fix it with `upper_bound - 1`, but then you are copying the walk's answer by a proof, not by the rule. When the statement says "walk", walk.

The third wrong turn is the **full scan per request**. It gives correct answers and passes the small tests, and then it times out on the tests with 10^5 cells and 8 · 10^4 requests whose numbers live near the bottom of the rack.

> **Note:** For a row-and-column sorted grid, the 2 good starting corners are the ones where one move goes up in value and the other goes down: top-right (left is smaller, down is larger) and bottom-left (up is smaller, right is larger).

**C++: the walk with 0-based `r` and `c`.**

```cpp
int r = 0, c = m - 1;
long long v;
while (r < n && c >= 0) {
    v = a[(size_t)r * m + c];
    if (v == x) break;
    if (v > x) {
        c--;
    } else {
        r++;
    }
}
if (r < n && c >= 0) {
    out += to_string(r + 1) + " " + to_string(c + 1) + "\n";
} else {
    out += "NOT FOUND\n";
}
```

The grid is stored as 1 flat `vector` of `n · m` values: cell `(r, c)` is at `r * m + c`. That is 1 allocation instead of `n`. The loop condition checks both exits: `r < n` (not off the bottom) and `c >= 0` (not off the left). After the loop, the same test tells us whether we stopped on `x` or walked off.

**Java: the same walk.**

```java
int r = 0, c = m - 1;
long v;
while (r < n && c >= 0) {
    v = a[r][c];
    if (v == x) break;
    if (v > x) {
        c--;
    } else {
        r++;
    }
}
if (r < n && c >= 0) {
    out.append(r + 1).append(' ').append(c + 1).append('\n');
} else {
    out.append("NOT FOUND\n");
}
```

In Java, `long[][] a = new long[n][m]` is fine here, since `n · m ≤ 10^5`. Collect the answers in 1 `StringBuilder` and print once: 10^5 calls to `System.out.println` would be slow.

## Writing The Solution

If the walk and the proof are clear, the code is short. Sanity checks first:

- Do we start at `r = 0`, `c = m - 1`, the top-right corner?
- Is the loop `while (r < n && c >= 0)`, so both exits are covered?
- Is the order of the tests right: equal first, then larger (`c--`), else smaller (`r++`)?
- After the loop, do we test "still inside" again, instead of trusting a flag?
- Do we print `r + 1` and `c + 1`, 1-based?
- Do we build all the output and print it once?

[[code-tabs]]

All 5 programs do the same walk. C++, C and JavaScript store the rack in 1 flat array; Java uses a 2D `long` array. The Python reference adds 1 small extra: a dictionary `memo` from `x` to its answer. The answer depends only on `x`, so when the same number is requested again, Python copies the old answer instead of walking again. This matters only for Python, which runs the walk about 50 times slower than C++. Our largest tests repeat numbers a lot, and the memo keeps Python well inside its limit; a plain Python walk also passes, with less room.

## Testing / Reflection

Let's run the code on Example 1 and watch each step drop a row or a column.

[[visual:staircase-dry-run]]

For 4 the walk takes 1 step left and stops. For 11 it goes down, down, left, down, down, and leaves through the bottom. 6 cells looked at for 11, and only 2 for 4, while the rack has 20.

**Time complexity:** O(n · m) to read the rack, then O(n + m) per request, so O(n · m + q · (n + m)) in total. For a 316 by 316 rack and 10^5 requests that is at most about 6 · 10^7 steps, against 10^10 for the full scan.

**Space complexity:** O(n · m) for the rack. The walk itself uses 2 integers.

Interesting observations:

- **The corner decides everything.** From the top-right, the 2 moves change the value in opposite directions, so 1 comparison is enough.
- **Each step removes a row or a column.** That is the whole proof of the `n + m` bound.
- **The walk finds a specific copy:** the rightmost `x` in the first row that has `x`. A different search finds a different copy.
- **A missing number leaves through the bottom or the left,** never through the top or the right, because the walk only moves down and left.
- **Many queries change the budget.** A method that is fine for 1 query (a full scan) can be far too slow for 10^5.

How we tested it:

- The brute force (rows from the top, each from the right) checked every small test.
- Racks with long runs of equal numbers catch `lower_bound` (leftmost copy).
- A number that sits only in the bottom-left corner catches the top-left start, which walks past it.
- Racks with 1 row or 1 column test both exits of the loop alone.
- Requests below the smallest and above the largest number test the left exit and the bottom exit.
- A rack of even numbers with odd requests makes the walk zigzag all `n + m` steps.
- Racks of 10^5 cells with 8 · 10^4 requests from the bottom rows make the full scan do about 8 · 10^9 checks.

Common mistakes:

- Starting at the top-left (or bottom-right) corner.
- Checking only `c >= 0` and forgetting `r < n`, so the code reads past the last row.
- Printing 0-based shelf and slot.
- Using `lower_bound` per row and printing the leftmost copy.
- Printing with 10^5 separate calls in Java, which is slow.

Related problems in this chapter: `count-negatives-sorted-grid` (the same staircase idea, but counting instead of searching), `count-sorted-grid-at-most` (the staircase counts cells at most `x`, then a binary search on the value), and `zero-rows-cols-marking` (another grid problem where rows and columns are handled as whole units).

Interview follow-ups:

- **What if you start at the bottom-left instead?** It works too: up is smaller, right is larger. It stops at a different copy: the leftmost `x` in the last row that holds `x`.
- **How many cells are at most `x`?** Walk the same staircase, and when you step down from row `r`, add `c + 1` to the count. That is O(n + m) per question.
- **What if the rows are sorted but the columns are not?** Then the staircase breaks; binary search each row, O(n log m).
- **What if the whole grid read row by row is sorted (each row starts above the previous row's end)?** Then it is 1 sorted list of `n · m` values, and 1 binary search over index `k` (row `k / m`, column `k % m`) takes O(log(n · m)).
- **What if `q` is much larger and the values are small?** Precompute the answer for every value once, with 1 pass over the rows from the top, and answer each request in O(1).

**Revision card:** start at `r = 0, c = m - 1`; equal → stop; larger → `c--`; smaller → `r++`; off the rack → `NOT FOUND`. At most `n + m` steps. It stops at the rightmost `x` of the first row that has `x`.

**Stand where 1 comparison throws away a whole row or a whole column, and a sorted grid gives up its answer in `n + m` steps.**
