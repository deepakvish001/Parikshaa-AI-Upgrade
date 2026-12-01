## Problem

**A board has `n` rows and `m` columns. Each cell holds a pebble `*`, a fixed peg `#`, or nothing `.`. Every pebble falls straight down until the cell below it is a peg, a pebble that has stopped, or the bottom edge. Pegs never move. Print the board after every pebble has stopped.**

```
Input:
4 5
**.*.
.#..*
*..#.
.*...

Output:
.*...
.#.*.
*..#.
**..*
```

Column 1 has 2 pebbles and no peg, so both reach the bottom. In column 2 the top pebble rests on the peg and stays. In column 4 the pebble falls 1 row and stops on the peg below it. In column 5 the pebble falls to the bottom.

## Understand The Problem

**Reading the statement.** This is a pure "do what it says" problem. There is no trick in the answer; the traps are all in the order in which the program does things. The limits, `n` and `m` up to 1000, mean up to 10^6 cells.

The story: a class in Pune builds a pegboard for the science fair. They place pebbles and pegs while the board lies flat, then stand it up with row 1 at the top. Without the story: a grid of characters, and gravity on every `*`.

**Checklist from the statement.** Write the rules as numbered steps before you write any code:

1. Row 1 is the top, row `n` is the bottom.
2. Pegs `#` never move.
3. A pebble falls straight down. It never changes its column.
4. A pebble stops when the cell right below it is a peg, a pebble **that has stopped**, or below the last row.
5. Empty cells `.` let pebbles through.
6. Print all `n` rows, each with `m` characters, after everything has stopped.

Step 3 is a big gift: columns do not affect each other. We can solve 1 column at a time. Step 4 hides the first trap: "a pebble that has stopped". A pebble that is still falling does not hold anything.

**State.** The board itself, as a grid of characters that we may change. In C++ a `vector<string>`, in Java a `char[][]`, in Python a list of lists (Python strings cannot be changed in place). For each column we will also keep 1 number, `land`, explained below.

> **Note:** A grid problem lives or dies on its indices. Decide once: `g[r][c]` is row `r`, column `c`, both from 0, and row 0 is the top. Write that sentence as a comment at the top of your code. Most grid bugs are a swapped `r` and `c`, or a "top" that the code thinks is the bottom.

The shape of the solution:

```
read n, m and the rows -> settle each column -> print the rows
```

## Coming Up With The Solution

**Example 1:** the sample above.

**Why this example?** It has 4 different stories in 1 board: pebbles stacking on the floor (column 1), a pebble resting on a peg (column 2, top), a pebble falling onto a peg (column 4), and a pebble falling alone to the floor (column 5).

**Example 2:** a 6 by 3 board.

```
*..        ...
*.*        ...
.#.   ->   .#.
*..        *.*
.*#        *.#
...        **.
```

**Why this example?** Column 1 has 3 pebbles with gaps between them. They end as a stack of 3 at the bottom, so every pebble stops on the pebble below it. Column 2 has a peg in row 3; the pebble below the peg falls to the bottom. Column 3 has a peg in row 5; the pebble above it falls to row 4, and nothing below the peg changes.

**Example 3:** a single column `*`, `*`, `.`, `.`, `*` (top to bottom).

**Why this example?** The bottom pebble is already on the floor. The middle pebble must fall 2 rows and stop on it, and the top pebble must stop on the middle one. The final column is `.`, `.`, `*`, `*`, `*`. This is the case that breaks a top-down scan, as we will see.

### Brute force

The most literal reading: gravity works in small steps. In 1 round, every pebble that has an empty cell right below it moves down by 1. Repeat rounds until a round moves nothing.

```
moved = true
while moved:
    moved = false
    for r = n-2 down to 0:
        for c = 0 .. m-1:
            if g[r][c] == '*' and g[r+1][c] == '.':
                move the pebble down by 1
                moved = true
```

This is correct. When nothing moves, every pebble has a peg, a pebble or the floor right below it, which is exactly the stopping rule. And nothing moves forever, because every move lowers a pebble and a pebble can only go down `n` rows.

But it is slow. A pebble in row 1 with empty cells below it needs about `n` rounds, and every round looks at all `n · m` cells. That is about `n · n · m` = 10^9 steps for a 1000 by 1000 board. Our Python version did not finish in 20 seconds on a board whose top quarter was full of pebbles.

### Optimal

Use step 3 of the checklist: handle 1 column at a time. Inside a column, look at it **from the bottom up**.

Why the bottom? A pebble's final place depends only on what is below it. The bottom-most pebble falls until the floor or the first peg below it. The next pebble above falls until that pebble, or a peg in between. So if we go upwards, everything below the current cell is already final when we get to it.

Keep 1 number per column: `land`, the lowest row that the next pebble can reach.

- Start with `land = n − 1`, the bottom row.
- Go `r` from `n − 1` up to 0:
  - If `g[r][c]` is a peg: pebbles above it can reach at most the row just above it, so `land = r − 1`.
  - If `g[r][c]` is a pebble: it falls to row `land`. Clear `g[r][c]`, put a pebble at `g[land][c]`, then `land = land − 1`, because that cell is now taken.
  - If it is empty: nothing happens.

As a helper:

```
settle(c):
    land = n - 1
    for r = n-1 down to 0:
        if g[r][c] == '#': land = r - 1
        else if g[r][c] == '*':
            g[r][c] = '.'
            g[land][c] = '*'
            land = land - 1
```

**Why is it correct?** We keep 1 fact true: when we reach row `r`, all cells from `r + 1` down to the next peg (or the floor) are final, and `land` is the lowest free cell among them, or `r` itself if there is none. At the start, nothing is below row `n − 1` and `land = n − 1`, so the fact holds. A peg at row `r` starts a new section: the cells right above it are free, so `land = r − 1`. A pebble at row `r` drops to `land`, the lowest free cell above the next obstacle, which is where the stopping rule puts it. Then `land` moves up by 1. Also `land ≥ r` always holds, so a pebble never moves up.

The order inside the pebble step matters a little. If the pebble does not move (`land == r`), we first write `.` and then `*` into the same cell, and the cell ends as `*`. If we wrote `*` first and `.` second, the pebble would vanish.

Every cell is visited once: O(`n · m`) = 10^6 steps.

Check it on column 2 of Example 1, top to bottom `*`, `#`, `.`, `*`. From the bottom: row 4 has a pebble, `land` = row 4, it stays, `land` becomes row 3. Row 3 is empty. Row 2 is the peg: `land` = row 1. Row 1 has a pebble: it stays on row 1. Result `*`, `#`, `.`, `*`, unchanged, as expected.

Now a column where pebbles really move: column 1 of Example 2, top to bottom `*`, `*`, `.`, `*`, `.`, `.`. Start with `land` = row 6. Rows 6 and 5 are empty. Row 4 has a pebble: it drops to row 6, and `land` becomes row 5. Row 3 is empty. Row 2 has a pebble: it drops to row 5, `land` becomes row 4. Row 1 has a pebble: it drops to row 4, `land` becomes row 3. The column is now `.`, `.`, `.`, `*`, `*`, `*`: 3 pebbles stacked on the floor, and each one was placed exactly once.

And column 3 of Example 2, top to bottom `.`, `*`, `.`, `.`, `#`, `.`. Row 6 is empty. Row 5 is the peg, so `land` = row 4. Rows 4 and 3 are empty. Row 2 has a pebble: it drops to row 4, right on top of the peg. Row 1 is empty. The cell below the peg, row 6, stays empty: nothing can reach it.

Notice what the walk never does: it never looks down from a pebble to search for a free cell. `land` already knows the answer. This is why every cell costs O(1) and the whole board costs O(`n · m`).

> **Note:** "Process in the right order" is the most common idea in simulation problems. Ask: whose final state does this cell depend on? Process those first. Here a pebble depends on what is below it, so we go bottom-up.

**Wrong turn 1: top-down.** A very natural loop goes over the rows from the top, and lets each pebble slide down while the cell below it is empty. **But this gives the wrong answer!** Take Example 3: `*`, `*`, `.`, `.`, `*`. The top pebble looks down and sees the second pebble, so it stays in row 1. Then the second pebble slides to row 4. The result has a gap: `*`, `.`, `.`, `*`, `*`. The top pebble stopped on a pebble that had not stopped yet. Step 4 of the checklist said "a pebble that has stopped". On Example 1, column 1 ends with pebbles in rows 2 and 4 instead of 3 and 4.

**Wrong turn 2: count and stack.** Another shortcut: count the pebbles in each column and put that many at the bottom. It ignores pegs completely. If you "fix" it by stacking them into the lowest cells that are not pegs, pebbles still pass through pegs. In column 2 of Example 1, the pebble on top of the peg drops below it, and the column becomes `.`, `#`, `*`, `*` instead of `*`, `#`, `.`, `*`. Counting is a good idea, but per section between pegs, not per column.

That counting version is actually a second correct solution: split each column at the pegs; in each section, count the pebbles, then fill the section with dots on top and that many pebbles at the bottom. It is the same as our `land` walk, just written differently.

**Wrong turn 3: 1 row per round.** That is the brute force. It is correct, and too slow when pebbles fall far.

**A correct middle way.** Go bottom-up over the rows, and slide each pebble down while the cell below it is empty. Because the rows below are already final, each pebble stops in the right place. It can cost up to `n` steps per pebble, so it is slower than the `land` walk in the worst case, but it is still far faster than the rounds.

**C++.** Read the rows into a `vector<string> g(n)` with `cin >> g[r]`. Write `settle` as a lambda that captures `g` and `n` by reference, `auto settle = [&](int c) { ... };`, and call it for every column. `g[r][c]` with a fixed `c` and changing `r` jumps between strings, but 10^6 such steps still take a few milliseconds. Join the rows into 1 string and print it once.

**Java.** Keep `static char[][] g` and `static int n, m`, so the helper `static void settle(int c)` can see them. Read each row with `br.readLine().trim().toCharArray()`; the `trim()` protects you from a stray `\r` at the end of a line. Build the output in 1 `StringBuilder`: `append(char[])` appends the whole row.

**Python and JavaScript.** Strings cannot be changed in place, so turn each row into a list of characters, then join them back at the end. The output is about 1 MB, so build 1 string and write it once.

**Corner cases.**

- `n = 1`: nothing can fall; the output equals the input.
- `m = 1`: a single column, 1 call of the helper.
- A peg in the bottom row: `land` becomes `n − 2` right away.
- A peg in the top row: `land` becomes −1, but no cell is above it, so nothing uses it.
- A full column of pebbles: every pebble stays where it is.
- A board without pebbles: the output equals the input.

## Writing The Solution

Before typing, check against the checklist:

- Is row 0 the top, and does the loop go from `n − 1` down to 0?
- Does a peg set `land = r − 1`, not `land = r`?
- Is the old cell cleared **before** the new cell is filled, so a pebble that stays does not vanish?
- Are pegs left untouched?

[[code-tabs]]

All 5 versions do the same thing. For every column, `land` starts at the bottom row. Going up, a peg moves `land` to the row above the peg, and a pebble jumps to `land` and pushes `land` up by 1. After all columns are settled, the rows are printed as 1 block of text.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:gravity-dry-run]]

Column 1: the pebble in row 3 falls to row 4, and the pebble in row 1 lands on row 3. Column 2: the pebble in row 4 stays, the peg in row 2 sets `land` to row 1, and the top pebble stays on it. Column 4: the peg in row 3 sets `land` to row 2, and the pebble in row 1 drops to row 2. Column 5: the pebble in row 2 falls to row 4. The printed board matches the expected output.

The corner cases by hand:

- `1 1` with `*`: `land` is row 1 and the pebble stays.
- `3 3` with `###`, `***`, `...`: under the pegs, all 3 pebbles fall to row 3.
- `5 1` with `*`, `*`, `.`, `.`, `*`: the result is `.`, `.`, `*`, `*`, `*`.
- A board of only dots and pegs: nothing changes.

Then a stress test against the rounds version:

```
for i in $(seq 1 300); do
  echo "$i 0 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small boards are at most 6 by 6, with random amounts of pebbles and pegs. Our solution agreed on all 300. The top-down version differed on 62 of them and the "through pegs" version on 46.

> **Note:** A brute force that moves things 1 small step at a time is the most trustworthy check for a simulation. It is too slow for the real limits, but it follows the statement word for word, which is exactly what you want from a checker.

**Time complexity:** O(`n · m`): every cell is visited once.

**Space complexity:** O(`n · m`) for the board.

Interesting observations:

- **Independent parts.** "Straight down" made every column its own little problem.
- **Order of processing.** Bottom-up means everything below is final; top-down reads cells that are still going to change.
- **A pointer instead of a search.** `land` remembers where the next pebble goes, so no pebble searches downwards.

How we tested it:

- The rounds brute force checked tiny boards.
- Pebbles above pebbles with gaps catch the top-down scan.
- Pebbles resting on pegs catch the "through pegs" stacking.
- A 1000 by 1000 board whose top quarter is full of pebbles catches the rounds.

Common mistakes:

- Scanning from the top.
- Letting pebbles pass through pegs.
- Writing the pebble before clearing its old cell, so a pebble that stays disappears.
- Swapping `n` and `m` when reading or looping.
- Trying to change a Python string in place.

Related problems in this chapter: `paint-robot-cells` (another grid walked by a fixed rule) and `conveyor-merge-sim` (another simulation where items wait for their turn in a fixed order).

Interview follow-ups:

- **What if gravity pulls to the left?** Settle each row instead of each column, scanning from the left wall to the right, with `land` starting at column 0.
- **What if the board is tilted 4 times: down, left, up, right?** Write 1 helper for "down" and rotate the board by a quarter turn between calls, or write the helper with a direction. Each tilt is O(`n · m`).
- **What if we only need the number of pebbles that moved?** A pebble moved exactly when `land` was not equal to `r` at the moment we placed it. Count those moments; there is no need to print the board.
- **What if a pebble breaks when it falls more than `k` rows?** In the `land` walk you know both `r` and `land`, so the fall is `land − r`; compare it with `k` before placing the pebble.

**Revision card:** columns are independent. Walk each column from the bottom up with `land` = the lowest free row: a peg sets `land = r − 1`, a pebble drops to `land` and `land` goes up by 1. Clear the old cell first. O(`n · m`). Traps: top-down scan, pebbles through pegs, 1 row per round.

**Find the order in which every cell is already decided when you reach it, and the simulation becomes 1 clean pass.**
