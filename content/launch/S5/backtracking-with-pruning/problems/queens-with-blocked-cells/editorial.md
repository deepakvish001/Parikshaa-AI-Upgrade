## Problem

**Put `n` queens on an `n × n` board, one in each row, only on clean squares (`.`), so that no two attack each other. Stained squares (`#`) cannot hold a queen, but they do not stop an attack. Count the placements with a recursive function `countPlacements(row, cols, diag1, diag2)`.**

```text
Input    Output
4        2
#..#
....
....
....
```

An empty `4 × 4` board has exactly 2 placements. Both of them put the row 0 queen in column 1 or column 2, so the stains on the two top corners remove nothing. The answer stays 2.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question here is "does a blocked square stop an attack, like a piece in chess would?" The answer changes the whole check. In this problem the answer is **no**: a stain is only ink.

Let's break the statement into its **key parts**:

- The board is `n × n`, with `n` at most 12.
- We place exactly `n` queens, **one in each row**.
- A queen may stand only on a **clean** square.
- No two queens may share a **column** or a **diagonal**. (They never share a row, because each row has one queen.)
- A stain **does not shield**: two queens in one column with a stain between them still attack.
- We **count** the placements; we do not print them.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countPlacements(int row, int cols, int diag1, int diag2) {
    // base case: row == n, every row has its queen: one placement
    // open = the clean squares of this row that no earlier queen attacks
    // for each open column: place the queen, count the ways for row + 1
}
```

We don't know every line yet. But we know its promise: "**given the queens in rows 0 to `row - 1`, return how many ways the rest of the rows can be finished.**" The first call is `countPlacements(0, 0, 0, 0)`: no row is filled and nothing is attacked.

### Questions about the input

- Can `n` be 1? **Yes.** One clean square gives 1, one stained square gives 0.
- Can every square be stained? **Yes.** Then the answer is 0.
- Can a whole row be stained? **Yes.** Then that row can hold no queen, so the answer is 0.
- Is the board square? **Yes**, always `n × n`.

### Questions about the output

- Can the answer be 0 on a clean board? **Yes**, for `n = 2` and `n = 3`.
- How big can the answer be? **14200**, for the empty `12 × 12` board. It fits in any integer type.
- Do the stains ever make the answer bigger? **No.** A stain only removes squares, so it can only remove placements.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, count by hand, then ask what a program must check.

```text
n = 4, no stain   ->  columns 1 3 0 2  and  columns 2 0 3 1   ->  2
```

**Why this example?** It is the plain puzzle, the one from the lesson. We write a placement as the list of columns, row 0 first. Knowing that the empty `4 × 4` board has 2 placements lets us check every stained `4 × 4` board against it.

```text
n = 4
#..#
....        row 0 can only use column 1 or 2
....        both placements already do
....    ->  2
```

**Why this example?** It is the first sample. The stains sit exactly where no placement goes, so they change nothing. A stain matters only if some placement wants that square.

```text
n = 5
.....
..#..       10 placements on the empty board
.....       2 of them use row 1, column 2
.....
.....   ->  10 - 2 = 8
```

**Why this example?** It is the second sample, and it holds the trap of the problem. Take a queen in row 0, column 2 and another in row 2, column 2. The stain sits between them. If the stain were a wall, they would be allowed together. But a stain is ink, so they attack, and the answer is 8, not more.

From these examples, some observations:

- Every placement is **one column per row**. That is a list of `n` numbers.
- A stain removes **one square**. It never changes which squares attack which.
- So the attack rule is exactly the plain n-queens rule, and the stains only change **where a queen may stand**.

That last point is the key to the whole problem: the board has two separate things in it. **Stains decide the allowed squares. Columns and diagonals decide the attacks.** Keep them in two separate places in the code, and they cannot mix.

### Brute force

The most direct idea: give every row a column, any column, and check the whole board at the end.

```python
from itertools import product

count = 0
for cols in product(range(n), repeat=n):
    if all(grid[r][cols[r]] == '.' for r in range(n)) and no_two_attack(cols):
        count += 1
```

Here `no_two_attack` compares every pair of rows `r1 < r2`: they attack if `cols[r1] == cols[r2]` or `abs(cols[r1] - cols[r2]) == r2 - r1`.

It is correct. It is also hopeless for big boards. It builds all `n^n` lists before it checks anything:

```text
n     n^n                     placements
4     256                     2
8     16777216                92
10    10000000000             724
12    8916100448256           14200
```

For `n = 12` that is about `8.9 · 10^12` lists. Even at `10^9` simple steps per second, that is hours. The brute force spends almost all of its time on lists that were already broken in their first two rows: if row 0 and row 1 have the same column, every one of the `n^(n-2)` ways to fill the rest is checked and thrown away.

### Optimal

The fix is the lesson's main rule: **check each rule the moment it can be checked.** When we place the queen of row `r`, every earlier queen is already known. So we can test the new queen against them right away, and if it is attacked, we never build anything below it.

We fill the rows from the top. Row by row:

1. **Choose:** pick a column `c` for this row whose square is clean and not attacked.
2. **Explore:** count the ways to finish the rows below.
3. **Unchoose:** remove the queen, so the next column can be tried.

To test "not attacked" in `O(1)`, we keep three marks, as in the lesson:

- `cols`: the columns already taken.
- `diag1`: the squares of **this row** that some earlier queen attacks along a diagonal going **down to the right**.
- `diag2`: the same along a diagonal going **down to the left**.

With arrays, the diagonals are indexed by `r - c` and `r + c`. Here we use **bitmasks** instead: one integer per mark, where bit `c` says something about column `c` of the current row. A mask for `n ≤ 12` needs only 12 bits.

Why are the diagonal masks so easy to move from one row to the next? A queen at column `c` attacks column `c + 1` one row below on the down-right diagonal. So the whole `diag1` mask moves **one bit to the left** (towards bigger columns) per row: `diag1 << 1`. On the down-left diagonal it attacks column `c - 1`, so `diag2` moves **one bit to the right**: `diag2 >> 1`. The `& full` cuts off the bit that falls off the right edge of the board, where `full = (1 << n) - 1` has the `n` low bits set.

Now the stains. Before the search, for each row we build `free[r]`, a mask with bit `c` set when square `(r, c)` is clean. The open columns of a row are then one line:

```python
avail = free[row] & ~(cols | diag1 | diag2)
```

Read it in words: "the squares that are **clean**, **and not** in a taken column or on an attacked diagonal". Notice where the stains go: **only** into `free`. They never touch `cols`, `diag1` or `diag2`. That is exactly the rule "a stain does not stop an attack": a queen's marks pass over stained squares as over any other square.

To try each open column, we take the lowest set bit again and again:

```python
while avail:
    bit = avail & -avail      # the lowest set bit
    avail ^= bit              # remove it from avail
    total += count_placements(row + 1, cols | bit, ((diag1 | bit) << 1) & full, (diag2 | bit) >> 1)
```

The trick `avail & -avail` keeps only the lowest set bit. For `avail = 0110` (columns 1 and 2) it gives `0010` (column 1); after `avail ^= bit`, `avail` is `0100`, and the next round gives column 2.

Where is the **unchoose** step? It is hidden in the arguments. We do not change `cols`, `diag1` or `diag2`; we pass **new** numbers `cols | bit` and so on to the next call. When that call returns, our own `cols` is still the old value. So the undo is free. With arrays, we would set `colUsed[c] = true` before the call and `false` after it; with masks passed by value, there is nothing to undo.

Here are the four parts of the function:

- **Promise.** `countPlacements(row, cols, diag1, diag2)` returns the number of ways to place queens in rows `row` to `n - 1`, given the marks of the queens above.
- **Base case.** `row == n`: every row has a queen. That is one complete placement: return 1.
- **Trust.** For each open column, trust the call for `row + 1` to count every way to finish below it, and add those counts.
- **Prune.** A stained or attacked square is never in `avail`, so its subtree is never built.

```python
def count_placements(row, cols, diag1, diag2):
    if row == n:
        return 1
    total = 0
    avail = free[row] & ~(cols | diag1 | diag2)
    while avail:
        bit = avail & -avail
        avail ^= bit
        total += count_placements(row + 1, cols | bit, ((diag1 | bit) << 1) & full, (diag2 | bit) >> 1)
    return total
```

Why does this count every placement **exactly once**? Take any valid placement, say columns `c0, c1, ..., c(n-1)`. In row 0, the square `(0, c0)` is clean and nothing attacks it yet, so bit `c0` is in `avail` and the loop takes it once. In row 1, the square `(1, c1)` is clean, and the only queen above does not attack it (the placement is valid), so bit `c1` is in `avail`, again taken once. Going down, the placement is one path from the root to a base case, and the base case adds 1 for it. Could it be counted twice? No: two different paths differ in some row's column, so they are two different placements. And could the search count something that is not a placement? No: every queen it places was tested against all queens above it, and a pair of queens is only ever tested once, when the lower one is placed. So the paths that reach `row == n` are exactly the valid placements.

If a row has no open column, `avail` is 0, the loop does nothing, and the call returns 0. That dead end is the pruning: it costs one call, not a whole subtree.

Let's run it by hand on the first sample. The board:

```text
     c0 c1 c2 c3
r0   #  .  .  #
r1   .  .  .  .
r2   .  .  .  .
r3   .  .  .  .
```

So `free = [0110, 1111, 1111, 1111]` (bit 0 is written on the right, so `0110` means columns 1 and 2), and `full = 1111`. Here are the frames, one row per call:

1. `count(0, 0000, 0000, 0000)`. `avail = 0110 & ~0000 = 0110`: columns 1 and 2. Take column 1 first.
2. `count(1, 0010, 0100, 0001)`. The queen at column 1 takes column 1, attacks column 2 down-right and column 0 down-left. `avail = 1111 & ~0111 = 1000`: only column 3.
3. `count(2, 1010, 1000, 0100)`. Now `diag1 = (0100 | 1000) << 1 & 1111 = 1000` and `diag2 = (0001 | 1000) >> 1 = 0100`. `avail = 1111 & ~1110 = 0001`: only column 0.
4. `count(3, 1011, 0010, 0010)`. `avail = 1111 & ~1011 = 0100`: only column 2.
5. `count(4, ...)`: `row == 4`, base case, return 1. Frames 4, 3 and 2 each return 1.
6. Back in frame 1: `total = 1`. Take column 2. By the mirror image, rows 1, 2 and 3 get columns 0, 3 and 1, and the base case returns 1 again.
7. Frame 1 returns `total = 2`. We print 2.

The search made exactly **9 calls**: the root, then 4 calls down each of the two paths. Not a single dead end. Every row below row 0 had exactly one open column, because the marks above it had already ruled out the rest.

Compare that with the **empty** `4 × 4` board. Here is its whole tree:

```text
count(0)
├── c0: count(1)
│   ├── c2: count(2)            avail = 0000: dead end, returns 0
│   └── c3: count(2)
│       └── c1: count(3)        avail = 0000: dead end, returns 0
├── c1: count(1) -> c3 -> c0 -> c2 -> count(4) base: 1
├── c2: count(1) -> c0 -> c3 -> c1 -> count(4) base: 1
└── c3: count(1)                (the mirror of c0: two dead ends)
```

It makes 17 calls and finds 2 placements. The two stains on the top corners cut away exactly the subtrees under `c0` and `c3`, where every branch was dead anyway. So the first sample is the same answer with fewer calls: 9 instead of 17.

Now the second sample, the `5 × 5` board with one stain at row 1, column 2. The empty `5 × 5` board has these 10 placements (row 0 first):

```text
0 2 4 1 3   *        2 0 3 1 4
0 3 1 4 2            2 4 1 3 0
1 3 0 2 4            3 0 2 4 1
1 4 2 0 3            3 1 4 2 0
4 2 0 3 1   *        4 1 3 0 2
```

The two marked with `*` put the row 1 queen in column 2, on the stain. Our code never offers that square: bit 2 is missing from `free[1]`, so those two branches are never entered. The other 8 are found exactly as on the empty board. The answer is 8.

What would a "stain is a wall" program add? It would also accept `2 0 2 4 1` and `2 4 2 0 3`. In both, the queens of row 0 and row 2 stand in column 2, with only the stain between them. Our masks reject them at once: when the row 0 queen takes column 2, bit 2 of `cols` is set for every row below, stain or no stain.

The same search can also be written with arrays, which some people find easier to read. It is the lesson's version with one more test:

```cpp
bool colUsed[12], d1[23], d2[23];

long long countWithArrays(int row) {
    if (row == n) return 1;
    long long total = 0;
    for (int c = 0; c < n; c++) {
        if (grid[row][c] == '#') continue;               // the stain: no queen here
        if (colUsed[c] || d1[row + c] || d2[row - c + n - 1]) continue;
        colUsed[c] = d1[row + c] = d2[row - c + n - 1] = true;     // choose
        total += countWithArrays(row + 1);                          // explore
        colUsed[c] = d1[row + c] = d2[row - c + n - 1] = false;    // unchoose
    }
    return total;
}
```

Both versions visit exactly the same tree. The array version spends a loop over all `n` columns in every call and must undo its marks by hand; the mask version jumps straight to the open columns and has nothing to undo. For `n = 12` both are fast in C++; in Python the masks are clearly faster, because one `&` replaces a loop of `n` tests, which is why our Python reference uses them.

> **Note:** Look at what the stains did in the code. They only changed `free[0]`. The attack masks were the same numbers they would be on an empty board. That is the whole difference between "a stain is ink" (our problem) and "a stain is a wall".

Now look at the cost of the full search on empty boards, the worst case for us:

```text
n     calls of count_placements     n^n (the brute force)
8     2057                          16777216
10    35539                         10000000000
12    856189                        8916100448256
```

For `n = 12`, our search makes under a million calls. In Python that is about a quarter of a second. The brute force would need over `10^13` steps. Stains only make our tree smaller, so the empty board is our slowest case.

How deep does the stack get? One frame per row, plus the base case: at most `n + 1 = 13` frames. No language needs special stack settings.

Now some wrong turns worth seeing.

**Wrong turn 1: the stain is a wall.** It feels natural from real chess: a piece in the way stops a queen. So someone writes the attack test as a walk from the new square upwards, along the column and both diagonals, stopping at the first `#`:

```python
for dc in (-1, 0, 1):
    r, c = row - 1, col + dc
    while r >= 0 and 0 <= c < n:
        if grid[r][c] == '#':
            break
        if queen_col[r] == c:
            return True
        r -= 1
        c += dc
```

On the second sample it prints 10, not 8. The 2 extra placements are ones where two queens face each other across the stain at row 1, column 2. **Lesson: read the rule about blocked squares twice. Here a stain only removes a square; it is not a piece.** If you keep stains in `free` and nowhere else, this mistake cannot happen.

**Wrong turn 2: a slip in the diagonal index.** With arrays, someone remembers that a diagonal "is `r - c`", and to avoid a negative index writes `abs(r - c)`:

```cpp
int dd = abs(row - c);
if (colUsed[c] || diagSum[row + c] || diagDiff[dd]) continue;
```

The index stays inside the array, so nothing crashes. But the diagonals `r - c = 2` and `r - c = -2` now share a slot. A queen at `(0, 2)` "blocks" the square `(3, 1)`, which it does not attack at all. Safe squares are rejected, and on the empty `4 × 4` board the count drops from 2 to 0. **Lesson: shift, do not fold. The value `r - c` runs from `-(n - 1)` to `n - 1`; store it at `r - c + n - 1`, which is a different slot for every diagonal.**

**Wrong turn 3: the stains are forgotten.** The plain n-queens code is copied from the lesson, the board is read, and then never used: `avail = full & ~(cols | diag1 | diag2)`. On the second sample it prints 10, the plain count for `n = 5`. **Lesson: when you reuse a known solution, list what is new in this problem, and check that each new rule is in the code.**

**Wrong turn 4: check only at the end.** That is the brute force again. It is correct and it passes small boards, but for `n = 12` it never finishes. **Lesson: a rule that can be checked when a queen is placed must be checked then. Each failed check removes a whole subtree.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we build `free[r]` from the `.` squares only? Yes: bit `c` is set when `grid[r][c] == '.'`.
- Is `full = (1 << n) - 1`, the `n` low bits? Yes.
- Is the base case `row == n`, returning 1? Yes.
- Is `avail = free[row] & ~(cols | diag1 | diag2)`? Yes, with the stains only in `free`.
- Does `diag1` move left (`<< 1`) and `diag2` move right (`>> 1`)? Yes. Either way round would also work, as long as both masks are moved in opposite directions.
- Is `& full` applied after the left shift? Yes; without it, bits past column `n - 1` pile up. They would never be read by `free[row] &`, so the answer would still be right, but the masks would grow for no reason.
- Do we print the count of the first call, `countPlacements(0, 0, 0, 0)`? Yes.

A few language notes. In C++ and C, `avail & -avail` works on `int` because the masks are small and non-negative. C++ uses `__builtin_ctz(bit)` to get the column number for the dry run; the count does not need it. Java uses `Integer.numberOfTrailingZeros(bit)` for the same. In Python, `bit.bit_length() - 1` gives the column. JavaScript numbers are 64-bit floats, but the bit operators work on 32-bit integers, which is more than enough for 12 bits. The answer is at most 14200, but we return `long long` / `long` anyway, out of habit for counting functions.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each queen placed on an open column, going down, and each base case that counts one placement.

[[visual:queens-blocked-dry-run]]

### What is the time complexity?

The time complexity is the number of calls times `O(1)` work per open column. There is no neat formula for the number of calls in n-queens, but we measured it: at most 856189 calls for the empty `12 × 12` board, and stains only remove calls. Each call does a few bit operations per open column. Compare that with the `O(n^n · n^2)` brute force: for `n = 12` it has about ten million times more leaves than our whole tree has calls.

### What is the space complexity?

`O(n)`: the `free` array has `n` masks, and the stack holds at most `n + 1` frames with four small integers each.

### Interesting observations

- The answer is not growing with `n` all the time. The empty boards give 1, 0, 0, 2, 10, 4, 40, 92 for `n = 1` to 8. `n = 6` has fewer placements than `n = 5`.
- A board with clean squares only on one placement has answer exactly 1. Our tests use such a board for `n = 12`: it checks that your code finds a single needle with no help from symmetry.
- On an empty board the answer is symmetric: the mirror of a placement is a placement. Stains break that symmetry, so do not halve the work by mirroring unless you check the stains are symmetric too.
- Because the masks are passed by value, the search needs no global "undo" at all. The same idea works for any state small enough to fit in an integer.
- The first sample shows how strong early checks are: 9 calls, with no dead end at all, for a board that the brute force would scan as 256 lists.

### Common mistakes

- Treating a stain as a wall, so queens across a stain are allowed: the count is too big.
- Folding the diagonal index with `abs(r - c)`: different diagonals share a slot and the count is too small.
- Using `r - c` as an array index without the `+ n - 1` shift: a negative index, which is undefined behaviour in C++.
- Forgetting the free mask, so queens stand on stains.
- Forgetting to unmark `colUsed[c]` and the diagonal marks after the call, when using arrays instead of masks.
- Moving both diagonal masks in the same direction.

### Edge cases our tests check

`n = 1` clean and stained; `n = 2` and `n = 3`, where no placement exists; the empty `12 × 12` board (14200) and the empty `11 × 11` board (2680); a fully stained `12 × 12` board; a `12 × 12` board where only one placement's squares are clean; a fully stained row and a fully stained column; a checkerboard of stains; the main diagonal stained; stains in the middle rows that would shield queens if they were walls; and stains only on the border of a `12 × 12` board.

### Interview follow-ups

- "**Print** every placement, not only the count." Keep a `colOf[row]` array, set it when you place a queen, and print it at the base case.
- "A stain **does** block attacks." Then the masks are not enough, because an attack now depends on what lies between two squares. Walk the column and diagonals up to the first stain, as in wrong turn 1, which is right for that version.
- "Can it be faster?" Place the queen of the row with the **fewest** open squares first, as in the lesson's fewest-choices rule. With many stains this cuts the tree further. For `n = 12` our plain order is already fast enough.
- "Some squares **must** hold a queen." Fix those rows first: set their bits in the masks before the search, and check that the fixed queens do not attack each other. Then run the same search over the other rows only. It is the same idea as the pre-filled cells in a sudoku: a given value is just a choice that was made for you.

**Reflection links a new idea to an old one: the stains are just a fourth mask, `free[row]`, added to the three marks from the lesson; keeping "where a queen may stand" apart from "what a queen attacks" is what makes the code both short and right.**
