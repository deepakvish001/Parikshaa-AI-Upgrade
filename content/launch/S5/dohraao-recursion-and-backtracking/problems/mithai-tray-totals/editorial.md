## Problem

**A tray of `r × c` slots (`r, c ≤ 5`) holds 1 to 9 pieces in every slot. Given every row total and every column total, count the trays that match them all.**

```text
Input    Output
2 2      2
3 4
4 3
```

Row 1 needs 3 pieces in 2 slots: `1 2` or `2 1`. Row 2 needs 4: `1 3`, `2 2` or `3 1`. Of these 6 pairs of rows, only `1 2 / 3 1` and `2 1 / 2 2` also give the column totals 4 and 3.

## Understand The Problem

Let's not jump to code. This is a revision problem, so first let's read the limits and ask which tool they point to. A tray has at most 25 slots, each with 9 choices. That is `9^25`, about `7 · 10^23` fillings: no computer can try them all. But the words "count every tray that fits" and the tiny board say **backtracking**: fill one slot at a time, and give up on a partial tray **as soon as it cannot be finished**. That second part, the early give-up, is **pruning**, and here it decides everything.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide everything: "can a slot be empty?", "what if the row totals and the column totals do not add up to the same number?" and "how big can the answer get?"

Let's break the statement into its **key parts**:

- Every slot holds **at least 1 and at most 9** pieces. **No slot is empty.**
- Every **row** must hit its total **exactly**, and so must every **column**.
- Two trays differ if **any slot** differs. We count trays, not sets of numbers.
- If nothing fits, the answer is **0**.
- The statement promises at most **`2 · 10^5` partial trays** that can still be finished. That is a promise about a **careful** search, not about every search.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int fill(int cell) {
    // all slots filled: this tray fits, return 1
    // i = cell / c, j = cell % c
    // which values d can this slot take so that row i and column j can still be finished?
    // for each such d: add d to the row and column sums, total += fill(cell + 1), take d away
    // return total
}
```

We don't know every line yet. But we know the shape: **choose, explore, unchoose**, one slot per level, with a check before we go down.

### Questions about the input

- How big is the tray? **At most 5 rows and 5 columns.** It can also be a single row or a single slot.
- What range do the totals have? A row of `c` slots holds **between `c` and `9c`** pieces, so every row total is in that range. The same for columns, with `r`.
- Do the row totals and the column totals always add up to the same number? **No.** Both add up to the pieces in the whole tray, so if they differ, no tray fits: the answer is 0.

### Questions about the output

- How big can the answer be? Every tray that fits is a partial tray too, the full one. So the answer is at most **`2 · 10^5`**. An `int` is enough.
- Do we print the trays? **No**, only how many.

> **Note:** The promise in the statement matters. A tray of 25 slots with loose totals can have far more than `2 · 10^5` fillings, and then no listing search could finish. The tests are built so that the careful search is fast. Our job is to **be** that careful search.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
r = 2, c = 2, rows 3 4, columns 4 3   ->  2
```

**Why this example?** It is the first sample, small enough to draw the whole search. The first slot can be 1 or 2, and after that every slot is **forced**: the last slot of a row and the last slot of a column have only one value left.

```text
r = 2, c = 2, rows 18 2, columns 10 10   ->  1
```

**Why this example?** Row 1 needs 18 in 2 slots, so both are 9. Row 2 needs 2, so both are 1. The totals pin down every slot. A good search should see this at once: the first slot needs at least `18 − 9 = 9`, and at most 9.

```text
r = 2, c = 2, rows 3 4, columns 4 4   ->  0
```

**Why this example?** The rows add up to 7 and the columns to 8. No tray fits. A search that only checks when a row is full still tries all the rows before it finds that out; a careful one fails on the very last slot it tries, and never gets far.

Some observations:

- We fill the slots in **row-major order**: row 0 from left to right, then row 1, and so on. Slot `cell` is in row `cell / c` and column `cell % c`.
- When we fill slot `(i, j)`, row `i` has **`kr = c − 1 − j`** empty slots left **after** this one, and column `j` has **`kc = r − 1 − i`**.
- Those `kr` empty slots will hold **at least `kr`** pieces (one each) and **at most `9 · kr`** (nine each). Any number in between is possible too.
- So after this slot, the row still needs `rowNeed − rowSum − d`, and that must be between `kr` and `9 · kr`. The same holds for the column.

### Brute force

The first idea: try every digit in every slot and check the totals at the end. That is `9^(r·c)` trays, hopeless above about 8 slots.

A better brute force fills the tray **one whole row at a time**. For each row, list every choice of `c` digits with the right row total. Then try every combination of rows, and at the end check the columns:

```python
from itertools import product
rows_ok = [[t for t in product(range(1, 10), repeat=c) if sum(t) == row_need[i]] for i in range(r)]

def go(i, cols):
    if i == r:
        return 1 if list(cols) == col_need else 0
    return sum(go(i + 1, tuple(a + b for a, b in zip(cols, t))) for t in rows_ok[i])
```

It is correct, and for small trays it is a perfect judge. But a row of 5 slots with total 25 has `3951` choices. Five such rows make `3951^5`, about `10^18` combinations, and the columns are checked only at the very end.

The **natural slow idea** sits in between: fill slot by slot, try all 9 digits, and check a row **when the row is full** and a column **when its last slot is filled**. It is a real backtracking search, and it is correct. Let's count its calls against the careful search:

```text
test                                   check when full   careful bounds
sample 1 (2 x 2)                       16                9
sample 2 (3 x 3)                       2655              810
a 5 x 5 tray of 1s and 2s (13214 ways) 94071777          133009
```

On the 5 × 5 tray the slow search makes about **94 million** calls, more than a second even in C++. The careful search makes **133 thousand**. Why so different? Checking a row only when it is full lets the first four rows be filled in every way that fits the rows, without asking whether the columns can still be reached. Most of those rows fail, but only when the last row comes.

Where exactly does the slow search lose its time? Look inside one row. It tries all 9 digits in each of the 5 slots and checks the row only at the end, so every time it starts a row it walks through `9 + 9^2 + … + 9^5`, about 66 thousand partial rows, to find the few dozen that hit the total. On a tray of 1s and 2s a row total is 7 or 8, and only a handful of rows of 1 to 9 reach it, so almost all of that walk is wasted. Then each row that fits starts the same walk again for the next row. The columns are judged only in the last row, so even rows that make a column impossible are expanded fully. Two cheap questions, asked at every slot instead of at the end of a line, remove almost all of this: "is the row already too full or too empty?" and "is the column?"

### Optimal

Let's check **both the row and the column at every slot**, with the bounds from the observations. For slot `(i, j)` with `kr` row slots and `kc` column slots left after it, the value `d` must satisfy:

```text
kr <= rowNeed[i] - rowSum[i] - d <= 9 * kr
kc <= colNeed[j] - colSum[j] - d <= 9 * kc
1  <= d <= 9
```

Move `d` to one side, and the allowed values form one range:

- **`lo = max(1, rowNeed − rowSum − 9·kr, colNeed − colSum − 9·kc)`**
- **`hi = min(9, rowNeed − rowSum − kr, colNeed − colSum − kc)`**

If `lo > hi`, the slot has no value and the loop does not run: that branch is pruned. Otherwise every `d` from `lo` to `hi` keeps both the row and the column finishable.

Now the **leap of faith**. `fill(cell)` assumes slots `0` to `cell − 1` are filled, with `rowSum` and `colSum` up to date. It trusts `fill(cell + 1)` to count every way to finish the tray from the next slot:

- **Base case:** `cell == r · c`. Every slot is filled. Return **1**.
- **Otherwise:** compute `lo` and `hi`; for each `d` in that range: add `d` to `rowSum[i]` and `colSum[j]`, add `fill(cell + 1)` to the total, then take `d` away again.

```python
def fill(cell):
    if cell == r * c:
        return 1
    i, j = divmod(cell, c)
    kr = c - 1 - j
    kc = r - 1 - i
    lo = max(1, row_need[i] - row_sum[i] - 9 * kr, col_need[j] - col_sum[j] - 9 * kc)
    hi = min(9, row_need[i] - row_sum[i] - kr, col_need[j] - col_sum[j] - kc)
    total = 0
    for d in range(lo, hi + 1):
        row_sum[i] += d
        col_sum[j] += d
        total += fill(cell + 1)
        row_sum[i] -= d
        col_sum[j] -= d
    return total
```

Why does a full tray always fit at the base case? Look at the last slot of row `i`: there `kr = 0`, so `lo` and `hi` both include `rowNeed − rowSum`, and `lo ≤ d ≤ hi` forces `d` to be **exactly** what the row still needs. The same happens at the last slot of each column, where `kc = 0`. So when the search reaches the base case, every row and every column is exact. We never need a final check.

Why is the prune safe? It skips `d` only when the rest of the row or the rest of the column **cannot** reach its total, even with all 1s or all 9s. Any tray that fits uses, at this slot, a value that leaves both finishable, so it lies inside `[lo, hi]`. No fitting tray is skipped.

Why is every tray counted once? A tray is one list of `r · c` values. The search reaches it along one path, choosing one value per level, and each level fixes one slot. So the count is exact.

Notice the bound is **exact for one line on its own**: a row with `kr` empty slots can reach any total from `kr` to `9 · kr`. But rows and columns share slots, so a partial tray can pass both checks and still die later. The prune removes **most** dead ends, not all. That is why the statement counts "partial trays that can still be finished" by this rule, and not "partial trays of real trays".

Now let's draw the whole recursion tree of the first sample. Rows `3 4`, columns `4 3`. Each line shows the call, the range of the slot, and the value tried:

```text
fill(0)  slot (0,0): kr 1, kc 1   lo max(1, 3-9, 4-9) = 1, hi min(9, 3-1, 4-1) = 2
  d = 1: fill(1)  slot (0,1): kr 0, kc 1   lo = hi = 3-1 = 2 (column: 3-9 .. 3-1 ok)
    d = 2: fill(2)  slot (1,0): kr 1, kc 0   lo = hi = 4-1 = 3
      d = 3: fill(3)  slot (1,1): kr 0, kc 0   lo = hi = 4-3 = 1
        d = 1: fill(4)  base case: 1 2 / 3 1, returns 1
  d = 2: fill(1)  slot (0,1): lo = hi = 3-2 = 1
    d = 1: fill(2)  slot (1,0): lo = hi = 4-2 = 2
      d = 2: fill(3)  slot (1,1): lo = hi = 4-2 = 2
        d = 2: fill(4)  base case: 2 1 / 2 2, returns 1
fill(0) returns 1 + 1 = 2
```

9 calls, and not one dead end: the bounds were tight enough that every branch reached a real tray. Here are the stack frames on the way to the first tray, from the bottom frame to the top one:

```text
step 1  [f(0)]                            slot (0,0) = 1, rowSum 1 0, colSum 1 0
step 2  [f(0), f(1)]                      slot (0,1) = 2, rowSum 3 0, colSum 1 2
step 3  [f(0), f(1), f(2)]                slot (1,0) = 3, rowSum 3 3, colSum 4 2
step 4  [f(0), f(1), f(2), f(3)]          slot (1,1) = 1, rowSum 3 4, colSum 4 3
step 5  [f(0), f(1), f(2), f(3), f(4)]    base case: return 1
```

On the way back, each frame takes its value away again, so when `fill(0)` tries `d = 2`, the sums are back to `0 0` and `0 0`.

Let's also hand run a slot where the **column** decides, not the row. Take the second example, rows `18 2`, columns `10 10`, at slot `(0, 0)`:

```text
row:    18 - 0 - 9*1 = 9 <= d <= 18 - 0 - 1 = 17
column: 10 - 0 - 9*1 = 1 <= d <= 10 - 0 - 1 = 9
digit:  1 <= d <= 9
range:  max(1, 9, 1) = 9 .. min(9, 17, 9) = 9
```

Only `d = 9`. Then slot `(0, 1)` is forced to 9 by its row, slot `(1, 0)` to 1 by its column, and slot `(1, 1)` to 1. One tray, found in 5 calls.

The second sample, rows `6 15 24` and columns `12 15 18`, has 76 trays. Let's follow the path to one of them, `1 2 3 / 4 5 6 / 7 8 9`, and write the range of every slot when the search gets there:

```text
slot    kr  kc  range   chosen
(0,0)   2   2   1..4    1
(0,1)   1   2   1..4    2
(0,2)   0   2   3..3    3
(1,0)   2   1   2..9    4
(1,1)   1   1   4..9    5
(1,2)   0   1   6..6    6
(2,0)   2   0   7..7    7
(2,1)   1   0   8..8    8
(2,2)   0   0   9..9    9
```

Look at how the ranges behave. Row 0 needs only 6, so its first slot can be at most `6 − 2 = 4`: the other two slots need at least one piece each. The last column of each row has one value. The whole last row is forced by the columns, because `kc = 0` there. Only 4 of the 9 slots are real choices.

And the third example, rows `3 4`, columns `4 4`. The search runs just like the first sample until the last slot `(1, 1)`. On the first path the row wants `4 − 3 = 1` and the column wants `4 − 2 = 2`. So `lo = 2`, `hi = 1`: empty. The other path ends the same way. No tray, and the answer is 0. With these tiny trays the careful search dies only at the end too, but on big trays the same check cuts branches high up.

> **Note:** time = calls × work per call. Each call of the careful search does `O(1)` work besides its loop, and every loop turn makes a call. So the time is about the number of partial trays that pass the check, at most `2 · 10^5` here. A search with weaker checks visits far more partial trays, and that difference, 133 thousand against 94 million on one of our tests, is the whole problem.

Now the wrong turns. There are four, and each one is a mistake learners really make.

**Wrong turn 1: checking only when a line is full.** This is the natural slow idea from above. It is correct, so it passes every small test, and it feels like backtracking. But on our 5 × 5 tests it makes from about `10^8` to several `10^8` calls, and it runs out of time. **Lesson: a check that waits until a line is complete lets the search build huge partial trays that were doomed long before. Ask at every slot: "can this row and this column still reach their totals?"**

**Wrong turn 2: allowing an empty slot.** Someone writes the range from 0, or assumes the rest of a row can hold 0 pieces (`hi = rowNeed − rowSum` without `− kr`). Then trays with an empty slot are counted, and the bounds let through partial trays that need empty slots later. The first sample already shows it: with 0 allowed, `0 3 / 4 0` fits too. **Lesson: copy the range of a value from the statement into the code, both ends: here 1 and 9.**

**Wrong turn 3: counting the current slot as still empty.** Someone writes `kr = c − j` instead of `c − 1 − j`. Now the bound asks the rest of the row, which is one slot shorter than it thinks, for at least one piece too many. At the last slot of a row, `kr` is 1 instead of 0, so the slot is asked to leave room for a slot that does not exist, and the exact value gets cut. Many fitting trays are lost. **Lesson: when a bound talks about "the rest", decide on purpose whether the current item is part of it, and test it at the last slot, where "the rest" is empty.**

**Wrong turn 4: checking the rows and forgetting the columns.** Someone bounds every slot by its row, which makes every row exact, and never looks at the column totals. The count is then the number of trays with the right rows, any columns. For the first sample it prints 6 instead of 2. **Lesson: list every constraint of the statement and point at the line of code that checks each one.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `kr` and `kc` count the slots **after** this one? Yes, `c − 1 − j` and `r − 1 − i`.
- Does the range start at **1** and end at **9**? Yes, both are inside `max` and `min`.
- Are **both** the row and the column bounds in the range? Yes, two terms in `lo` and two in `hi`.
- Is every change to `rowSum` and `colSum` **undone** after the call? Yes.
- Does the base case return 1 **without** a final check? Yes, the forced last slots make every line exact.
- Is the depth safe? At most 26 frames.
- Is the answer type big enough? Yes, at most `2 · 10^5`, so `int` works.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at how the range of each slot shrinks to a single value, and how the two trays are counted.

[[visual:mithai-tray-dry-run]]

### What is the time complexity?

The careful search makes one call per partial tray that passes the check, and each call does `O(1)` work plus its loop. So its time complexity is `O(P)`, where `P ≤ 2 · 10^5` is the number of such partial trays, as the statement promises. Without a promise, a counting search like this one is exponential in the worst case: it can never be faster than the number of trays it counts. The check-when-full search is also exponential, and much bigger on our tests: up to several `10^8` calls.

### What is the space complexity?

The recursion is `r · c + 1 ≤ 26` frames deep. We keep `r` row sums and `c` column sums. That is `O(r · c)`, tiny.

### Interesting observations

- The **last slot of every row and every column is forced**: its range has exactly one value or none. So a 5 × 5 tray really has only `4 × 4 = 16` free slots. The top-left 4 × 4 block decides the whole tray.
- If the row totals and the column totals have **different sums**, the answer is 0. You could check that first and print 0 at once. Our search finds it anyway at the bottom-right slot, but the early check is a nice extra prune.
- Turning the tray on its side (rows become columns) does not change the answer. It can change how many calls the search makes, but for `r, c ≤ 5` the row-major order is fine.
- A total of `c` or `9c` pins a whole row to all 1s or all 9s. Such rows shrink the search a lot. Our tests with digits only 1 and 2, or only 8 and 9, are the hardest for the slow idea, because many rows look possible until the very last row.
- Could we remember results instead? Two partial trays with the same next slot, the same sum in the current row and the same column sums have exactly the same number of finishings. So `fill` could be memoized on `(cell, rowSum[i], colSum[0..c−1])`. That turns the search into dynamic programming and counts even huge answers. It is the idea behind the follow-up about a 10 × 10 tray below; for this problem the pruned search is enough.
- The bounds are the same idea as in the chapter on pruning: "even in the best case, can this branch still reach the goal?" Here the best and worst cases are easy to compute: all 1s and all 9s.

### How to test it yourself

Use the row-by-row brute force as a judge on small trays: up to 3 × 3, or 2 rows of 4, or 5 rows of 2, with random totals taken from random trays. Then add trays whose totals do not add up (answer 0), trays with totals at `c` or `9c`, and single rows and single columns. To see the speed problem, time your solution on a 5 × 5 tray made only of 1s and 2s: the careful search answers at once, and a check-when-full search takes seconds. It also helps to count your calls with a global counter. If your careful search makes more than `2 · 10^5` calls on any of our kinds of tests, some bound is weaker than it should be: print `lo` and `hi` for a few slots and compare them with a hand computation.

### Common mistakes

- Checking a row or a column only when it is full.
- Letting a slot hold 0, or forgetting that the rest of a row needs at least one piece per slot.
- Counting the current slot among the empty ones (`c − j`).
- Bounding by the row only and forgetting the columns.
- Not undoing `rowSum` and `colSum` after the call.
- Adding a final check of every column at the base case and forgetting the row, or the other way round, when the bounds are written differently from ours.

### Edge cases our tests check

A single slot that fits and one that does not; a single row and a single column, where every slot is forced; totals that pin rows to all 1s or all 9s; row and column totals with different sums (answer 0); a 3 × 3 tray with 2191 ways and a 5 × 2 tray with 3951 ways; and 5 × 5 trays of only 1s and 2s, or only 8s and 9s, where the slow idea makes about `10^8` calls or more.

### Interview follow-ups

- "Print every tray." Keep the tray in a grid, write `d` into it before the call, and print it at the base case. The count bounds the output.
- "Also, no two slots in a row may hold the same number." Add a `used` mask per row, and tighten the bounds: the rest of the row now holds at least the sum of the smallest unused digits, and at most the sum of the largest.
- "The tray is 10 × 10." Listing is hopeless then. Count with dynamic programming row by row, keeping the column sums so far as the state; or, for large sizes, with more advanced counting.
- "Which order of filling makes the search smallest?" Fill the slot with the **fewest** allowed values first. That is the most-constrained-first idea from the sudoku problem of chapter 4.

**Reflection: in a backtracking search, the question "can this partial answer still be finished?" is worth asking at every step, not only at the end. When the best and the worst completion are easy to compute, turn them into a range for the next choice, and the dead branches never grow.**
