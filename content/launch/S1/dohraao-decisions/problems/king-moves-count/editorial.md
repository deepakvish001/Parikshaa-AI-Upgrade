## Problem

**A king stands at row `r` and column `c` of an `n × n` board (1 ≤ n ≤ 10^9, 1 ≤ r, c ≤ n). In one move it steps to any touching square, along a side or at a corner. Print how many squares it can move to.**

```text
Input:  8 1 1
Output: 3
```

On a normal chess board most players know the answer by heart: 8 in the middle, 5 on a side, 3 in a corner. This problem asks the same question for a board of any size, from a single square up to a board with a billion rows. The middle of a big board is easy. The hard part is the very small boards, where "corner", "side" and "middle" stop meaning what we expect. This is a revision problem for the whole decisions chapter: conditions, `else-if` ladders, the ternary, and above all careful testing of small cases.

## Understand The Problem

Let us ask the usual questions before we write any code.

**Input.** One line with 3 whole numbers `n`, `r` and `c`. The starter has already read them into `int` variables.

- How are rows and columns numbered? From 1 to `n`. Row 1 is one end of the board and row `n` is the other end. The same goes for columns.
- Can `n` be 1? **Yes.** Then the board is a single square, and the king stands on it. `r` and `c` must both be 1.
- Can `n` be 2? **Yes.** Then the board has 4 squares, and every one of them touches the other 3.
- Can `n` be huge? **Yes**, up to 10^9. That still fits in an `int` (the largest `int` is about 2.1 × 10^9), and we never multiply 2 big numbers, so there is no overflow here.

**Output.** One whole number. It is the number of squares the king can step onto in one move. It is never more than 8.

**Process.** Look at the 8 squares around the king: 3 above, 3 below, 1 to the left and 1 to the right, counting the diagonals. Count the ones that are on the board.

> **Note:** The king never "jumps". A move is one step to a square that touches its own square. So the king's possible squares are always inside a small 3 × 3 block with the king in the centre. Everything in this problem is about how much of that block is left on the board.

## Coming Up With The Solution

The best way into a problem like this is to draw small boards and count by hand. Let us start with the chess board we know, and then shrink it.

**Example 1:** `8 1 1` → `3`

Why this example? It is the first sample, and it is the classic corner. The king is in row 1, column 1. Above it is row 2, but there is no row 0 below it. To its right is column 2, but there is no column 0 to its left. So it can reach only rows 1 and 2, and only columns 1 and 2. That is a 2 × 2 block of 4 squares. One of the 4 is the king's own square, and a king cannot "move" to where it already is. So the answer is 4 − 1 = 3.

**Example 2:** `6 3 6` → `5`

Why this example? It is the second sample, and it is a side square on a board that is not 8 × 8. Row 3 has a row above it and a row below it, so all 3 rows (2, 3, 4) are there. Column 6 is the last column of this board, so there is no column 7. Only columns 5 and 6 are left. The block is 3 × 2 = 6 squares, minus the king's own: 5. Notice the last column here is 6, not 8. Code that thinks "the last column is 8" would treat column 6 as a middle column and print 8.

**Example 3:** `3 2 2` → `8`

Why this example? This is the smallest board with a true "inside" square. On a 3 × 3 board, the centre square touches all 8 others. It also shows that a board does not need to be big for the king to have all 8 moves. It needs only one free row and one free column on each side.

**Example 4:** `2 1 1` → `3`

Why this example? Now the board is so small that every square is a corner. The king at (1, 1) touches (1, 2), (2, 1) and (2, 2): 3 squares. The king at (2, 2) also has 3. There are no "side" squares and no "inside" squares at all on a 2 × 2 board. Any method that sorts squares into corner, side and inside must still get this right.

**Example 5:** `1 1 1` → `0`

Why this example? It is the smallest board of all. There is one square and the king is on it. There is no other square to go to, so the answer is 0. Look closely at this square: it is in row 1, which is the first row, and it is also in row `n` = 1, which is the last row. It is in the first column and also the last column. It touches every wall at once. This is the case that most solutions get wrong.

Let us collect the results in a table. For each example, count the rows the king can reach and the columns it can reach.

| Board | Square | Rows it can reach | Columns it can reach | Block | Answer |
|---|---|---|---|---|---|
| 8 × 8 | (1, 1) | 2 | 2 | 4 | 3 |
| 6 × 6 | (3, 6) | 3 | 2 | 6 | 5 |
| 3 × 3 | (2, 2) | 3 | 3 | 9 | 8 |
| 2 × 2 | (1, 1) | 2 | 2 | 4 | 3 |
| 1 × 1 | (1, 1) | 1 | 1 | 1 | 0 |

Every row of the table follows the same rule: **answer = rows × columns − 1**. That is the key observation of the whole problem.

**Why does the rule work?** The squares the king can reach, plus its own square, form a rectangle. Its rows are the rows from `r − 1` to `r + 1` that exist on the board. Its columns are the columns from `c − 1` to `c + 1` that exist. Any row from that list and any column from that list together make a square the king touches. So the rectangle has `rows × cols` squares, and all of them except the king's own are moves.

**How many rows can the king reach?** Start with 1, its own row. Row `r − 1` exists when `r > 1`. Row `r + 1` exists when `r < n`. So:

- `rows = 1 + (r > 1 ? 1 : 0) + (r < n ? 1 : 0)`
- `cols = 1 + (c > 1 ? 1 : 0) + (c < n ? 1 : 0)`

Each of `rows` and `cols` is 1, 2 or 3. Let us check the small boards with this formula.

- On a 1 × 1 board, `r = 1` and `n = 1`. Is `r > 1`? No. Is `r < n`? No. So `rows = 1`, and `cols = 1` the same way. Answer: 1 × 1 − 1 = 0. Correct, with no special case.
- On a 2 × 2 board at (1, 1): `r > 1` is false, `r < n` is true, so `rows = 2`. The same for columns. Answer: 2 × 2 − 1 = 3. At (2, 2): `r > 1` is true, `r < n` is false, so again `rows = 2`. Answer 3. Correct.
- On a huge board in the middle: both tests are true, so 3 × 3 − 1 = 8.

> **Note:** The 2 tests `r > 1` and `r < n` are **independent**. On a 1 × 1 board both are false at the same time; on most boards both are true at the same time. That is why they must be 2 separate conditions, and not 2 rungs of one `else-if` ladder, where only one rung can ever run.

**Observations.**

- The answer depends only on how many walls the king's block touches, and on whether 2 walls touch the same row (or the same column) of the king.
- Rows and columns do not affect each other. We can work them out separately and multiply.
- `rows` and `cols` can each be 1, 2 or 3, so the answer can only be 1 × 1 − 1 = 0, 2 × 2 − 1 = 3, 2 × 3 − 1 = 5 or 3 × 3 − 1 = 8. The value 1 × 2 or 1 × 3 never appears, because `rows = 1` happens only when `n = 1`, and then `cols = 1` too.
- So `n = 1` is the only board with the answer 0, and `n = 2` is the only board where every square gives 3.

### Brute force

The most literal method acts out the king's rule. Try each of the 8 steps one by one: change the row by −1, 0 or +1, and the column by −1, 0 or +1, but not both by 0. For each step, check whether the new square is on the board.

```text
count ← 0
FOR dr IN (−1, 0, 1):
    FOR dc IN (−1, 0, 1):
        IF dr = 0 AND dc = 0 THEN skip
        nr ← r + dr, nc ← c + dc
        IF 1 ≤ nr ≤ n AND 1 ≤ nc ≤ n THEN count ← count + 1
PRINT count
```

This is always correct, because it does exactly what the statement says. It never needs to think about corners or small boards: on a 1 × 1 board every step leaves the board, and the count stays 0. It uses loops, which come in the next chapter, so we keep it only as a checker. Without loops you could write the 8 checks out by hand, one `if` per direction, and add them up. That works too, but it is 8 long lines where a typo can hide.

### Optimal

```text
READ n, r, c
rows  ← 1 + (1 IF r > 1 ELSE 0) + (1 IF r < n ELSE 0)
cols  ← 1 + (1 IF c > 1 ELSE 0) + (1 IF c < n ELSE 0)
moves ← rows × cols − 1
PRINT moves
```

4 short lines, no ladder, and no special case. The ternary `(r > 1 ? 1 : 0)` turns a condition into 1 or 0, so we can add conditions like numbers. In C and C++ a comparison is already 1 or 0, so `1 + (r > 1) + (r < n)` also works, but the ternary says what we mean in every language.

There is also a correct **ladder** version, the way most people first think about it:

```text
IF n = 1 THEN PRINT 0
ELSE IF (r = 1 OR r = n) AND (c = 1 OR c = n) THEN PRINT 3
ELSE IF r = 1 OR r = n OR c = 1 OR c = n THEN PRINT 5
ELSE PRINT 8
```

It works, but it needs 3 things to be exactly right: the `n = 1` rung, the corner rung **before** the side rung, and `n` (not 8) as the last row. The formula needs none of these, which is why we prefer it. Still, it is worth seeing each mistake once.

**A wrong turn: the ladder without `n = 1`.** Drop the first rung, and the single square of a 1 × 1 board is treated as a corner, because `r = 1` and `c = 1` are true. The program prints 3 for a board where the king cannot move at all.

**Another wrong turn: `else if` for the 2 walls.** Some people start with 3 rows and take one away for each wall: `if (r == 1) rows--; else if (r == n) rows--;`. On a big board that is fine, since `r` cannot be both 1 and `n`. On a 1 × 1 board it is both, but `else if` takes away only 1 row. The result is 2 × 2 − 1 = 3 instead of 0.

**A third wrong turn: 8 minus 3 per wall.** "Each wall the king touches takes away 3 squares" sounds right for a side: 8 − 3 = 5. But at a corner, 2 walls each take away 3 squares, and the diagonal corner square is taken away twice. So 8 − 6 = 2, while the right answer is 3. On a 1 × 1 board it gives 8 − 12 = −4, a negative number of moves.

**A fourth wrong turn: thinking every board is 8 × 8.** Writing `r < 8` instead of `r < n` is easy when the story starts with a chess board. On a 100 × 100 board, row 100 is a wall, but `100 < 8` is false, so the code forgets that wall. On a small board, like 5 × 5, row 5 is a wall, but `5 < 8` is true, so the code thinks there is a row 6.

**A fifth wrong turn: the side rung first.** In the ladder, a corner square is also on a side. If the side rung comes first, every corner stops there and prints 5. The corner rung is never reached. On a 2 × 2 board every square is a corner, so this code prints 5 everywhere. In an `else-if` ladder the first true rung wins, so the most special case must come first.

> **Note:** When cases overlap, as "corner" and "side" do here, an `else-if` ladder must test the narrower case first. Or better, find a rule like `rows × cols − 1` where the cases do not overlap at all.

## Writing The Solution

Check these before you submit:

- Do you test `r > 1` and `r < n` as 2 separate conditions, not as an `else-if` pair?
- Do you use `n`, not 8, for the last row and the last column?
- Do you subtract 1 for the king's own square?
- Does `1 1 1` print `0`?
- Does `2 1 1`, and every other square of a 2 × 2 board, print `3`?
- Does `3 2 2` print `8` and `3 1 2` print `5`?
- Does a far corner of a huge board, like `1000000000 1000000000 1`, print `3`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `8 1 1`.

[[visual:king-moves-dry-run]]

| Step | n | r | c | rows | cols | moves |
|---|---|---|---|---|---|---|
| read | 8 | 1 | 1 | – | – | – |
| rows | 8 | 1 | 1 | 2 | – | – |
| cols | 8 | 1 | 1 | 2 | 2 | – |
| moves | 8 | 1 | 1 | 2 | 2 | 3 |

`r > 1` is false and `r < n` is true, so `rows = 1 + 0 + 1 = 2`. The columns work the same way: `cols = 2`. Then `moves = 2 × 2 − 1 = 3`, and `3` is printed.

Now try the second sample, `6 3 6`, in the same table by hand: `rows = 1 + 1 + 1 = 3`, `cols = 1 + 1 + 0 = 2`, `moves = 3 × 2 − 1 = 5`.

**How the tests are built.** The hidden tests aim at each trap in turn. Boards of size 1 catch the ladder without `n = 1`, the `else-if` walls and the "8 minus 3" rule. Boards of size 2 catch a side rung placed before the corner rung, since every square there is a corner. Boards of other sizes, small like 5 and big like 100 or 10^9, catch a fixed 8 in the code. Random tests cover corners, sides and inside squares of many boards from 1 to 50 and near 10^9, so every one of the 4 possible answers 0, 3, 5 and 8 appears many times.

**What is the time complexity?** O(1): 2 short formulas and one multiplication, whatever the size of the board. Even for `n = 10^9`, the work is the same as for `n = 8`. The brute force is also O(1), since it always tries exactly 8 steps.

**What is the space complexity?** O(1): a few `int` boxes. We never build the board, which is lucky, because a board of 10^9 × 10^9 squares could not fit in any computer.

**Interesting observations.**

- Small cases are where formulas and ladders differ. A ladder copies our words ("corner", "side", "inside"), and words like these were made for big boards. The formula `rows × cols − 1` counts what is really there, so it stays right when the words stop making sense.
- The 2 tests `r > 1` and `r < n` are a range check in disguise: they ask "is there room on this side?". The brute force asks the same thing as `1 ≤ nr ≤ n`.
- A total count across the whole board is a nice extra exercise. On an `n × n` board with `n ≥ 2` there are 4 corners with 3 moves each, `4 × (n − 2)` side squares with 5 each, and `(n − 2)²` inside squares with 8 each.

**Common mistakes.**

- Forgetting that `n = 1` gives 0.
- Using `else if` where 2 independent `if` tests are needed.
- The rule `8 − 3 × walls`, which counts a corner square twice.
- Writing 8 instead of `n` for the last row or column.
- Putting the side rung before the corner rung in a ladder.
- Forgetting the `− 1` for the king's own square, which prints 4, 6 and 9 instead of 3, 5 and 8.

> **Note:** For any problem about a grid, test the boards of size 1 and 2 before anything else. On these tiny boards the first row is also the last row, and that breaks many rules that look fine on paper.

**Related problems.** `hand-game-winner` also sorts its inputs into a few cases with a ladder, and the order of the rungs matters there too. `rooms-overlap-area` works with rows and columns separately in the same way: it finds the overlap on each axis and then multiplies.

**Interview follow-up.** What about other chess pieces? A knight moves 2 squares one way and 1 square the other, so it has 8 possible jumps, and the same "try each step and check it is on the board" brute force works at once. But the `rows × cols` trick does not work for a knight, because its squares do not form a rectangle. Another follow-up: on a board with walls that wrap around, like a ring road, where row `n` touches row 1 again, every square is an inside square. The answer is then 8 whenever `n ≥ 3`. Which answers do boards of size 1 and 2 give then, and why?

**Count the rows and the columns the king can reach with 2 independent tests each, multiply, and take away its own square: `rows × cols − 1` is right for every board, even 1 × 1 and 2 × 2.**
