## Problem

**Solve `6 × 6` sudokus: fill every empty cell with a digit from 1 to 6 so that every row, every column and every box of 2 rows by 3 columns holds each digit exactly once. Each puzzle has exactly one solution. Write it as a recursive function `fillGrid(left)`.**

```text
Input     Output
1         256413
2.6413    413625
413625    532146
532.46    641532
6415.2    364251
364251    125364
.25364
```

Four cells are empty. Row 0 is missing only a 5, row 2 only a 1, row 3 only a 3 and row 5 only a 1.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first thing to pin down is the **shape of a box**. A `6 × 6` sudoku can be cut into boxes of 2 rows by 3 columns or of 3 rows by 2 columns. Here it is **2 rows by 3 columns**: three bands of two rows, two stacks of three columns. One wrong formula for the box and every check is wrong.

Let's break the statement into its **key parts**:

- The grid is `6 × 6`, with digits 1 to 6.
- Three rules: every **row**, every **column**, every **box** holds 1 to 6 exactly once.
- Boxes are **2 rows by 3 columns**, numbered 0 to 5.
- Some digits are **given**; we fill the rest.
- Each puzzle has **exactly one** solution, so the first complete grid we find is the answer.
- Up to 20 puzzles in one input.

Before any logic, let's write the shape of the function we will fill in:

```cpp
bool fillGrid(int left) {
    // base case: left == 0, every cell is filled: return true
    // choose the empty cell with the fewest allowed digits
    // if it has no allowed digit: return false
    // for each allowed digit d:
    //     put d, mark it; if fillGrid(left - 1) is true: return true
    //     erase d, clear the marks
    // return false
}
```

We don't know every line yet. But we know its promise: "**fill the `left` empty cells legally; return `true` and keep the grid filled if that is possible, else return `false` and leave the grid as it was.**" The first call is `fillGrid(number of dots)`.

### Questions about the input

- Can a puzzle have no empty cell? **Yes.** Then we print it as it is.
- Do the given digits ever break a rule? **No.**
- How few digits can be given? **8**, the fewest any `6 × 6` sudoku with one solution can have. So there are at most 28 empty cells.
- How many puzzles? **Up to 20.**

### Questions about the output

- Is the answer unique? **Yes**, the statement promises it.
- What do we print? **6 lines of 6 digits** per puzzle, no blank lines.
- Can we stop at the first solution? **Yes.** Since there is only one, it is the answer.
- Do we print the given digits too? **Yes**: the whole grid, given and filled cells alike, with no dots left.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2.6413    row 0 misses only 5
413625
532.46    row 2 misses only 1
6415.2    row 3 misses only 3
364251
.25364    row 5 misses only 1
```

**Why this example?** It is the first sample. Every empty cell is **forced**: it has exactly one allowed digit. A good solver should fill such a puzzle without a single guess.

```text
2....3            4.....
.1..2.            .56...
....4.            ..2..5
6.15..            ......
..4...            3...4.
....6.            .1.3..
```

**Why this example?** It is the second sample: two real puzzles with 10 and 9 given digits. Here most cells have 2, 3 or more allowed digits at the start, so the solver must choose, and the choice of **which cell to fill next** makes a big difference, as we will measure.

```text
......
5...1.
.....6
..14..
2...3.
..4...
```

**Why this example?** It has only 8 givens, the fewest possible. 28 cells are empty. Any idea that tries all digits in all empty cells, `6^28` grids, is hopeless here, so the checks must come early.

Some observations:

- The box of cell `(r, c)` is found from its band `r / 2` (0, 1 or 2) and its stack `c / 3` (0 or 1): **box = `(r / 2) * 2 + c / 3`**.
- A digit `d` may go into `(r, c)` only if `d` is not yet in row `r`, column `c` or box `box(r, c)`.
- These are the lesson's three used arrays, exactly as for the `4 × 4` sudoku, with a different box formula.

### Brute force

The slowest idea: fill every empty cell with any digit and check all the rules at the end.

```cpp
bool tryAll(int k) {
    if (k == emptyCells.size()) return gridOk();
    auto [r, c] = emptyCells[k];
    for (int d = 1; d <= 6; d++) {
        grid[r][c] = d;
        if (tryAll(k + 1)) return true;
    }
    grid[r][c] = 0;
    return false;
}
```

It is correct, but it checks nothing until the grid is full. A puzzle with 20 empty cells has up to `6^20 ≈ 3.7 · 10^15` grids to try. Even our second sample is far too much for it.

The first real step is the lesson's rule: **check each rule the moment it can be checked.** When we put a digit into a cell, we can test it at once against its row, column and box. The simplest correct version does that with scans, and fills the first empty cell in reading order:

```python
def ok(g, r, c, d):
    if d in g[r]:
        return False
    if any(g[y][c] == d for y in range(6)):
        return False
    br, bc = r // 2 * 2, c // 3 * 3
    return all(g[y][x] != d for y in range(br, br + 2) for x in range(bc, bc + 3))
```

This already solves every puzzle in our tests. But it has two costs: each check scans 18 cells, and the reading order can be very unlucky. On one of our test puzzles it makes **5086** calls. Let's fix both.

### Optimal

**Fix 1: used tables.** Keep three bitmasks: `rowUsed[r]`, `colUsed[c]` and `boxUsed[b]`, where bit `d` is set when digit `d` is already there. A digit is allowed in `(r, c)` when bit `d` is clear in all three:

```python
used = row_used[r] | col_used[c] | box_used[box_of(r, c)]
allowed = not (used >> d & 1)
```

That is an `O(1)` check, like the queen arrays. To keep the three tables in step with the grid, we change them in one helper, both ways:

```python
def put(r, c, d, on):
    bit = 1 << d
    grid[r][c] = d if on else 0
    row_used[r] ^= bit
    col_used[c] ^= bit
    box_used[box_of(r, c)] ^= bit
```

We only ever call `put(r, c, d, True)` when bit `d` is clear, and `put(r, c, d, False)` right after it, so `^=` sets the bit the first time and clears it the second time. One helper for both directions makes it hard to forget a mark on the way back.

**Fix 2: fewest choices first.** At each call, we look at **every** empty cell and count its allowed digits. We fill the cell with the **fewest**. This does three things:

- A cell with **1** allowed digit is forced. We fill it without any guess, and the tree does not branch.
- A cell with **0** allowed digits means the branch is dead. We return `false` at once, before filling anything else.
- When we must guess, we guess where there are the fewest options, so a wrong guess is found and undone quickly.

Here are the four parts of the function:

- **Promise.** `fill_grid(left)` fills the `left` empty cells legally and returns `True`, or returns `False` and leaves the grid as it found it.
- **Base case.** `left == 0`: the grid is full and every digit passed its checks. Return `True`.
- **Prune.** Pick the empty cell with the fewest allowed digits. If that number is 0, return `False`.
- **Trust.** For each allowed digit: put it, trust `fill_grid(left - 1)` to finish the grid if it can. If it returns `True`, return `True` at once, keeping the digit. Otherwise erase the digit and try the next one. If no digit works, return `False`.

```python
def fill_grid(left):
    if left == 0:
        return True
    best_r = best_c = -1
    best_count = 7
    for r in range(6):
        for c in range(6):
            if grid[r][c] == 0:
                used = row_used[r] | col_used[c] | box_used[box_of(r, c)]
                count = 6 - bin(used >> 1).count("1")
                if count < best_count:
                    best_r, best_c, best_count = r, c, count
    r, c = best_r, best_c
    if best_count == 0:
        return False
    used = row_used[r] | col_used[c] | box_used[box_of(r, c)]
    for d in range(1, 7):
        if used >> d & 1:
            continue
        put(r, c, d, True)
        if fill_grid(left - 1):
            return True
        put(r, c, d, False)
    return False
```

Let's compute one mask by hand, for cell `(0, 1)` of the first sample. Row 0 holds `2 6 4 1 3`. Column 1 holds `1 3 4 6 2` (rows 1 to 5). Box 0, rows 0 and 1 and columns 0 to 2, holds `2 6 4 1 3`. Put together, the used digits are 1, 2, 3, 4 and 6, so the mask is `1011110` in binary (bit 0 on the right, never set). The count is `6 - 5 = 1`, and the only clear bit among 1 to 6 is bit 5. So the cell is forced to 5, exactly as we found by eye.

The count uses `used >> 1` because the masks use bits 1 to 6; bit 0 is never set. Then `6 - (number of used digits)` is the number of allowed digits.

Strictly, the line `if best_count == 0: return False` is not needed: with no allowed digit, the loop would skip all six digits and fall through to `return False` anyway. We keep it because it says the idea out loud: **a cell with no option is a dead end, and we stop here.** It also saves the second mask computation.

What about ties? Several cells often have the same smallest count, for example all four cells of the first sample. Our scan keeps the **first** one it meets, because it only replaces the best cell when the new count is strictly smaller. Any tie rule gives a correct answer, because the puzzle has one solution and the search tries every allowed digit of the chosen cell. The tie rule only changes the order of the work, and so the number of calls a little.

Why does the promise hold? Look at the two ways out of the loop. If a deeper call returns `True`, the grid is full and legal, and we return `True` without touching it: the promise "keep the grid filled" holds. If every digit fails, each one was put and then erased, so the grid and the marks are exactly as they were when we started: the promise "leave the grid as it was" holds. By the leap of faith, it holds for every call, and the first call either solves the puzzle or reports that it cannot.

Let's run it by hand on the first sample. The empty cells are `(0, 1)`, `(2, 3)`, `(3, 4)` and `(5, 0)`, and the first call is `fill_grid(4)`:

1. `fill_grid(4)` scans the four empty cells. Each has exactly 1 allowed digit. The scan keeps the first cell with the smallest count, `(0, 1)`. Its only digit is 5. `put(0, 1, 5, True)`, call `fill_grid(3)`.
2. `fill_grid(3)` scans three cells; each still has 1 option. It picks `(2, 3)` and puts 1. Call `fill_grid(2)`.
3. `fill_grid(2)` picks `(3, 4)` and puts 3. Call `fill_grid(1)`.
4. `fill_grid(1)` picks `(5, 0)` and puts 1. Call `fill_grid(0)`.
5. `fill_grid(0)` is the base case: return `True`. Every frame above returns `True` at once, keeping its digit.

The stack of frames at the deepest point:

```text
fill_grid(4)   put 5 at (0,1)   waiting
fill_grid(3)   put 1 at (2,3)   waiting
fill_grid(2)   put 3 at (3,4)   waiting
fill_grid(1)   put 1 at (5,0)   waiting
fill_grid(0)   base case: True
```

Five calls, no guess, no undo. That is what "forced cells" means in practice: the tree is a single straight line from the root to the base case.

Now the second sample, where guessing happens. We count the calls of two versions on its two puzzles, and on two more puzzles from our tests:

```text
puzzle                    first empty cell     fewest choices first
sample 2, first           124                  27
sample 2, second          108                  28
8 givens                  1167                 47
an unlucky one            5086                 28
```

The first sample's puzzle needs 5 calls either way. On the harder ones, "fewest choices first" makes about 30 calls: barely more than one call per empty cell. Most of its calls fill a forced cell. The reading order makes 4 to 180 times more calls, because it often fills a cell with many options while a forced cell elsewhere is waiting, and then guesses wrong and has to back up a long way. Over 20 minimal puzzles from our generator, the reading order made 4123 calls in total and fewest-choices-first made 603.

> **Note:** Each call of the fewest-choices version scans all 36 cells, which costs more than the reading order's "find the first dot". It still wins by far, because it makes so many fewer calls. This is the lesson's point about ordering: **a little more work per call can save a lot of calls.**

Let's look inside the first puzzle of the second sample, where the fewest-choices search makes 27 calls for 26 empty cells. Here are its first steps:

```text
call  cell    allowed   put
0     (3,4)   3         3      forced
1     (3,5)   2         2      forced
2     (3,1)   4         4      forced
3     (0,1)   5 6       5      the only guess
4     (0,2)   6         6      forced
5     (0,4)   1         1      forced
...   every later cell is forced
26    no empty cell: base case, True
```

Row 3 is nearly full, so its three empty cells are forced first. After that, no cell is forced any more, and the best cell, `(0, 1)`, has two options. The search tries 5 first, and from there every cell is forced again until the grid is full. One guess, and it happens to be right; if it had been wrong, some cell would have reached 0 options a few calls later, and the search would have come back to `(0, 1)` and tried 6.

Why is the reading order so unlucky on some puzzles? Take the puzzle with 5086 calls:

```text
......
...1.4
......
.2...6
..1...
.6351.
```

The top row is empty. Reading order starts at `(0, 0)`, where all 6 digits are allowed, and then `(0, 1)`, with 4. It is guessing in the emptiest part of the grid, while the bottom rows hold forced cells that would have told it the answer. A wrong guess in row 0 is often found only many cells later, so whole subtrees are built and thrown away. Fewest-choices-first starts in the bottom row instead, at `(5, 5)`, which is forced, and it turns out that at every step some cell is forced: 28 calls and not a single guess.

Here is a case where even the best order must guess. On this puzzle from our tests, the fewest-choices search makes 107 calls:

```text
.....2
.456..
..4.6.
......
..64..
.3....
```

At the start, no empty cell is forced: the best ones have 2 allowed digits. The search picks one, tries the smaller digit, follows the forced cells that appear, and at some point meets a cell with 0 options. It returns `false`, the caller erases its digit and clears its marks, and tries the other digit. This is where the undo matters: a mark left behind would block a digit that is in fact free.

How deep does the stack get? One frame per filled cell plus the base case: at most 28 empty cells, so at most 29 frames, well within the 37 the statement mentions. Every language is safe.

Now some wrong turns worth seeing.

**Wrong turn 1: the box formula for 3 × 2 boxes.** Someone remembers "divide the row by one size and the column by the other" and writes `(r / 3) * 3 + c / 2`. That is the formula for boxes of 3 rows by 2 columns. Every number is still in 0 to 5, so nothing crashes, but the box rule is now checked on the wrong cells. On the first sample the wrong boxes make some forced digit look used, the solver finds no legal digit for that cell, gives up, and prints the puzzle with zeros in it. **Lesson: test your box formula on a picture: cells `(0, 2)` and `(1, 0)` share box 0; cells `(0, 2)` and `(0, 3)` do not.**

**Wrong turn 2: erasing the digit but not the marks.**

```cpp
grid[r][c] = d;
rowUsed[r] |= 1 << d; colUsed[c] |= 1 << d; boxUsed[boxOf(r, c)] |= 1 << d;
if (fillGrid(left - 1)) return true;
grid[r][c] = 0;   // the marks of d are never cleared
```

On puzzles where every cell is forced, nothing is ever undone, so this passes. But the first time a guess fails, digit `d` stays "used" in that row, column and box. Later the right digit looks forbidden, and the search fails on a puzzle that has a solution. On the 107-call puzzle above, it prints a grid with zeros left in it. **Lesson: every change on the way down must be undone on the way up. A helper like `put(r, c, d, on)` that does all four changes in one place makes this hard to get wrong.**

**Wrong turn 3: not passing success up.**

```java
if (fillGrid(left - 1)) solved = true;
put(r, c, d, false);
```

The deeper call solved the grid, but this frame does not stop: it erases its digit and tries the next. Every frame does the same on the way back, so the solved grid is taken apart cell by cell, and the program prints the puzzle with zeros in the empty cells. **Lesson: when the promise is "leave the grid solved", the frame must return at once on success. Undo only after a failure.**

**Wrong turn 4: check only at the end.** That is the first brute force. It is correct and it handles the first sample (4 empty cells, `6^4 = 1296` grids). On a puzzle with 28 empty cells it never finishes. **Lesson: a rule that can be checked when a digit is placed must be checked then.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the box formula `(r / 2) * 2 + c / 3`? Yes.
- Do the given digits go through `put`, so their marks are set before the search? Yes.
- Is `left` the number of dots in the puzzle? Yes.
- Does the scan pick the cell with the **smallest** count, and return `false` when it is 0? Yes.
- Does the loop skip digits whose bit is set in any of the three masks? Yes.
- On success, do we return `true` **without** erasing? Yes.
- On failure, do we erase the digit **and** clear its marks? Yes, both inside `put(..., false)`.
- Are the masks reset for every puzzle? Yes.

A few language notes. C++ counts the used digits with `__builtin_popcount(used >> 1)` and Java with `Integer.bitCount(used >> 1)`; Python uses `bin(used >> 1).count("1")`, and C and JavaScript use a small loop. All five versions keep the grid and the masks as globals, so `fillGrid` needs only `left`. The output is built as text and printed once.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each call picking the cell with the fewest options, placing its digit, and the base case at the end.

[[visual:mini-sudoku-dry-run]]

### What is the time complexity?

Each call scans 36 cells and tries at most 6 digits, so it costs `O(36)`. The number of calls has no neat formula, but we measured it: about 25 to 110 per minimal puzzle with fewest-choices-first, so the time complexity is `O(36 · calls)`, a few thousand steps per puzzle and well under a second for 20 puzzles in every language. The worst case of any sudoku search is exponential, but the checks and the order keep it tiny for `6 × 6` grids.

### What is the space complexity?

`O(1)` for the grid and the three masks, all of fixed size, plus at most 29 stack frames.

### Interesting observations

- A `6 × 6` sudoku with one solution needs at least 8 givens. Our generator finds such puzzles. It starts from a random full grid, empties the cells in a random order, and after each one counts the solutions with a search like ours that stops as soon as it finds 2. If the count is still 1, the cell stays empty; if it is 2, the digit goes back. So every puzzle in our tests has exactly one solution by construction, and the validator checks it again.
- Uniqueness is what lets us stop at the first solution. In a puzzle with many solutions, our code would print one of them, the one found first in its search order.
- Fewest-choices-first turns most of the search into **forced moves**. That is exactly how people solve sudokus by hand: look for a cell where only one digit fits.
- A cell with 0 options is a **dead end found early**. It can appear far from the cell just filled, so scanning all cells catches it at once, while the reading order only finds it when it gets there.
- The same code solves a `4 × 4` or a `9 × 9` sudoku if you change the size and the box formula. For `9 × 9`, fewest-choices-first is what makes hard puzzles fast.
- If a puzzle had **no** solution, the first call would return `false` and the grid would be left exactly as it was given, with its empty cells still 0. The statement rules this out, but it is a nice check of the promise: a failed search leaves no trace.

### Common mistakes

- The wrong box formula, such as `(r / 3) * 3 + c / 2` for 2 × 3 boxes.
- Forgetting to set the marks of the **given** digits before the search.
- Erasing the digit but not clearing its marks.
- Not returning at once when the deeper call succeeds.
- Not resetting the masks between puzzles.
- Counting allowed digits with bit 0 included, so every count is off by one.

### Edge cases our tests check

A puzzle with no empty cell; one empty cell; one empty cell in every row; a whole empty box; two whole empty rows; 8 givens; a puzzle that is very slow in reading order; a puzzle where fewest-choices-first must guess and back up; two puzzles with the same solution; 20 minimal puzzles in one input; and full grids printed back unchanged.

### Interview follow-ups

- "Check that the puzzle has **exactly one** solution." Do not stop at the first one: count solutions and stop at 2. Our generator and validator do exactly that.
- "Solve a `9 × 9` sudoku." The same code with size 9 and box `(r / 3) * 3 + c / 3`. Use bitmasks of 10 bits.
- "Make it faster still." Also look for a digit that fits in only **one** cell of a row, column or box, and place it there. That is the second hand-solving rule, and it removes even more guesses.
- "Add a rule: the two long diagonals must also hold 1 to 6 once." Keep two more masks, one per diagonal, and add them to the `used` test for cells on a diagonal. Every extra rule is one more mask in the same `O(1)` check, and it makes the search even smaller, because more digits are ruled out early.
- "Solve 10^5 puzzles, not 20." Then the cost per call matters more. Keep a list of the empty cells so the scan does not walk over full ones, and count allowed digits with a lookup table of the 64 possible masks instead of counting bits each time.

**Reflection links a new idea to an old one: the three used tables are the queen arrays again, one per kind of rule, and the new idea is the order: fill the cell with the fewest choices, and most of the search becomes forced moves.**
