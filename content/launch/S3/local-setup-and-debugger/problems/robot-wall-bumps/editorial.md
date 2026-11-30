## Problem

**A robot starts on the tile `S` of a grid with cupboards `#` and follows `m` commands `U`, `D`, `L`, `R`; a step onto a cupboard or out of the grid is a bump and the robot stays. Print the final row, the final column and the number of bumps.**

```
Input:
3 4
S..#
.#..
....
11
RRRDDLLUULU

Output:
1 1 3
```

The robot moves right 2 times, and the 3rd `R` would put it on the cupboard at row 1, column 4: bump 1. Then `D D L L U U` take it down, left and up, back to the start. `L` would take it out of the room on the left: bump 2. `U` would take it out on the top: bump 3. It ends on row 1, column 1.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **Rows go down, columns go right.** Row 1 is the top row, column 1 the left column. So `U` makes the row smaller, `D` makes it bigger, `L` makes the column smaller, `R` makes it bigger.
- **There are 2 reasons to bump.** The next tile is a cupboard, or the next tile is outside the room. Both count the same.
- **A bump does not end the walk.** The robot stays and reads the next command.
- **The start tile is free.** `S` is a normal floor tile; the robot may leave it and come back.
- **The answer is 1-based.** Inside the program we will count rows and columns from 0, and add 1 when we print.

The shape of the solution, before we know it:

```
read the grid, find S -> for each command: find the next tile, bump or move -> print
```

> **Note:** This problem is easy to solve and easy to get wrong. The danger is not the idea but 1 line: the test that decides whether the next tile is a bump. That line reads the grid, and a read outside the grid is exactly what this chapter's tools are made to catch.

### Questions about the input

- How big is the grid? **Up to 1000 rows and 1000 columns.** Rows and columns can be different: a grid of 2 rows and 5 columns is allowed, and so is 1000 rows of 1 column.
- How many commands? **Up to 2 · 10^5.** Each one is O(1) work, so the whole walk is fast.
- How is the grid given? **As `rows` words of `cols` characters.** So we can read each row as a string.

### Questions about the output

- What is printed? **1 line, 3 numbers**: the final row and column counted from 1, and the bumps.
- How big can the bumps get? **At most `m`, so at most 2 · 10^5.** An `int` is enough.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 3 × 4 grid above with `RRRDDLLUULU` → `1 1 3`.

**Why this example?** It has both kinds of bump: a cupboard (the 3rd `R`) and 2 edges (the last `L` and `U`, at the top-left corner). And the robot comes back to its start tile, so we see that `S` is a free tile.

**Example 2:** a grid of 2 rows and 5 columns, `.....` and `S..#.`, with `RRRUURRDD` → `2 5 3`.

**Why this example?** The grid is not square. Any mix-up between rows and columns shows up on a grid like this and hides on a square one. The robot also bumps into 3 different things: the cupboard, the top edge and the bottom edge.

**Example 3:** the 3 × 3 grid `#.#`, `.S.`, `#.#` with `UDDURLLRUU` → `1 2 1`.

**Why this example?** The robot walks into each of the 4 free tiles around the middle and back. A program that never really moves the robot gets every answer here wrong, but a program that mixes up rows and columns gets it right, because the grid is square.

What did we do by hand? For each command we **looked at the tile the robot would step on**. Before looking at it, we asked: **is it still in the room?** If not, bump. If it is, we looked whether it holds a cupboard. Only a free tile inside the room means a move.

Observations:

- A command changes the row by -1, 0 or +1 and the column by -1, 0 or +1.
- The next tile is `(nr, nc)`. It is a bump if `nr` is not in `0..rows-1`, or `nc` is not in `0..cols-1`, or the tile is `#`.
- The order of those tests matters: the tile can only be read once we know it exists.

### Brute force

Here is a version that is very hard to get wrong, because it has no edge test at all. Make a bigger grid with a frame of cupboards around the room: 1 extra row above, 1 below, 1 extra column on the left and 1 on the right.

```
framed = a (rows + 2) x (cols + 2) grid of '#'
copy the room into framed[1..rows][1..cols]
start at the S, which is now at (r + 1, c + 1)
for each command:
    (nr, nc) = next tile
    if framed[nr][nc] == '#': bumps += 1
    else: move
print r, c, bumps     # the frame makes them 1-based already
```

Why is it correct? A step out of the room lands on the frame, and the frame is all cupboards, so it is a bump, exactly as the rules say. And the robot can never get past the frame, so `nr` stays in `0..rows+1` and `nc` in `0..cols+1`: every read is inside the framed grid. It is as fast as the direct way, O(rows · cols + m), but it copies the whole grid once. We use it as the checker for small tests.

> **Note:** A frame of walls (also called a border or sentinel) is a real trick, not only a checker. It is useful in flood fill and in grid BFS too, where the edge test would otherwise appear in many places.

### Optimal

The direct way keeps the grid as it is and puts the edge test in the bump condition:

```
for each command:
    nr = r + dr, nc = c + dc
    if nr < 0 or nr >= rows or nc < 0 or nc >= cols or g[nr][nc] == '#':
        bumps += 1
    else:
        r = nr, c = nc
print r + 1, c + 1, bumps
```

Why is this safe? In C++, Java, Python and JavaScript, `||` (`or`) works left to right and stops at the first test that is true. So when `nr` is -1, the test `nr < 0` is already true, the rest is skipped, and `g[nr][nc]` is never read. The read happens only when all 4 edge tests are false, that is, when the tile is inside the grid. The edge tests come first on purpose.

Now the tempting wrong turn. Many people write the cupboard test first, because cupboards are what the story is about, and forget the edges: `if (g[nr][nc] == '#') bump; else move;`. On a few small hand tests where the robot never touches a wall of the room, it works. **But this gives the wrong answer!** On sample 1, the 10th command is `L` at row 0, column 0. The program reads `g[0][-1]`. In C++, `operator[]` on a `string` does not check the index, so it reads the byte just before the row. That byte is not `#`, so the robot "moves" to column -1, off the map. The next command `U` reads `g[-1][-1]`: a whole string object that does not exist, with a garbage address inside it. On our machine the program crashed there with a segmentation fault and printed nothing. On another machine it might print a wrong cell. It never prints `1 1 3`.

> **Note:** C++ has a surprise at the right edge too. For a `string` of length `cols`, `g[r][cols]` is allowed and gives the character `'\0'`, which is not `#`. So a missing right-edge test lets the robot step 1 tile off the grid without any crash at all, and then go further.

The second wrong turn mixes up rows and columns: `if (nr < 0 || nr >= cols || nc < 0 || nc >= rows || ...)`. Every test is there, but `nr` is compared with the number of columns and `nc` with the number of rows. On a square grid that is the same thing, so samples 1 and 3 pass. Sample 2 has 2 rows and 5 columns. There the robot cannot go past column 2, because `nc >= rows` says "off the grid" already at `nc = 2`. And when it goes down from row 2, `nr = 2` is less than `cols = 5`, so the test lets it through and the program reads `g[2]`, past the end of the vector of 2 rows. The fix is a habit: write `rows` next to `nr` and `cols` next to `nc`, and always test on a grid that is not square.

The third wrong turn is 1 missing character: `if (g[nr][nc] = '#')`. That is not a comparison. It writes `#` into the next tile, and the value of the whole expression is the character `#`, which is 35, which counts as true. So every command becomes a bump, the robot never moves, and on sample 1 the program prints `1 1 11`. The good news: the compiler sees this one. More on that below.

**C++.** The reference reads the grid into a `vector<string>`, finds `S` with `find`, and keeps `r` and `c` as 0-based ints. The bump test is the 5-part `||` above, edges first.

**Java.** The grid is a `byte[][]`, read with a small reader on a `DataInputStream`. Java checks every array index, so the missing edge test does not read garbage: `g[0][-1]` throws `ArrayIndexOutOfBoundsException` at once, a runtime error that shows the line. That is a big help, but only if a test reaches the edge.

**Python.** Here is a trap that only Python has. A negative index is legal in Python: `grid[-1]` is the **last** row, and `grid[r][-1]` the last tile of a row. So a missing edge test does not crash. A step off the top of the room silently "wraps around" and checks a tile on the bottom row. The reference keeps all 4 edge tests for that reason. A step off the bottom, `grid[rows]`, does raise `IndexError`.

**JavaScript.** `g[-1]` is `undefined`, and `undefined[nc]` throws a `TypeError`. `g[r][cols]` is `undefined` too, which is not `"#"`. So again the edge tests must come first.

**C.** The grid is 1 block of memory with `cols + 1` characters per row. A missing edge test there reads the neighbour row or the bytes around the block: usually no crash, just a wrong walk.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Do the 4 edge tests come before `g[nr][nc]` in the condition?
- Is `nr` compared with `rows` and `nc` with `cols`?
- Is it `==`, not `=`, in the cupboard test?
- Does `U` make the row smaller and `D` make it bigger?
- Is 1 added to the row and the column when printing?

[[code-tabs]]

The C++ code reads the rows as strings, finds `S`, and turns each command into a change `dr`, `dc`. Then 1 `if` with 5 tests decides between a bump and a move. The Java code does the same on `byte` arrays. The Python version uses a small dictionary from letters to moves.

## Testing / Reflection

Let's run the code on sample 1 and watch every command.

[[visual:robot-dry-run]]

The first 2 `R` commands move the robot to row 1, column 3. The 3rd `R` looks at row 1, column 4, which is `#`: bump 1. Then `D`, `D`, `L`, `L`, `U`, `U` are all moves, along the free tiles of the left side, back to row 1, column 1. The 10th command `L` gives `nc = -1`: the test `nc < 0` is true, so the robot stays, and the grid is not read. That is bump 2. The 11th command `U` gives `nr = -1`: bump 3, again without a read. The program prints `1 1 3`.

### How the tools catch it

Each of the 3 wrong programs is caught by a different tool. Save the samples as `in1.txt`, `in2.txt` and `in3.txt`.

First, warnings catch the typo. `g++ -Wall -Wextra main.cpp` on the program with `=` prints:

```
main.cpp:34:23: warning: suggest parentheses around assignment used as truth value [-Wparentheses]
   34 |         if (g[nr][nc] = '#') {
```

"Assignment used as truth value" is the compiler's way of saying "did you mean `==`?". If you really wanted an assignment there, you would write extra parentheses, and the warning would go away. Never ignore this warning.

Second, the sanitizer catches the missing edge test. Compile with `-g -fsanitize=address,undefined` and run sample 1:

```
g++ -std=c++17 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in1.txt
```

It stops with (trimmed):

```
ERROR: AddressSanitizer: SEGV on unknown address
The signal is caused by a READ memory access.
    #0 in main main.cpp:31
```

Line 31 is `if (g[nr][nc] == '#') {`. ASan names the line where the bad read happened, which is already most of the answer. Even more direct is the library's own check. Compile with `-D_GLIBCXX_ASSERTIONS` (or with `-D_GLIBCXX_DEBUG`, which turns it on too), and the very first step off the grid, `g[0][-1]`, stops the program:

```
basic_string.h:1258: ... operator[](size_type) ...: Assertion '__pos <= size()' failed.
```

The index -1 became a huge unsigned number, and the string knows its size is 4. Notice the `<=`: index `size()` itself is allowed, which is why the right edge can slip through by 1 tile.

Third, the swapped bounds pass the square samples under every tool, because nothing goes wrong there. Run sample 2 with `-D_GLIBCXX_DEBUG`, and the step down from row 2 is caught:

```
Error: attempt to subscript container with out-of-bounds index 2, but
container only holds 2 elements.
```

The container with 2 elements is the vector of 2 rows. So the tool helps only if the test can show the bug: a grid that is not square.

Finally, the debugger can stop exactly at the first step off the grid, with a condition. In `gdb ./main`, type `break 31 if nr < 0 || nc < 0 || nr >= rows || nc >= cols`, then `run < in1.txt`. It stops at the 10th command. `print nr` shows `0`, `print nc` shows `-1`, and `print ch` shows `76 'L'`. You see the exact command that leaves the room, before anything is read.

> **Note:** A good set of local flags for this whole module: `-Wall -Wextra -g -fsanitize=address,undefined` for most runs, and `-D_GLIBCXX_DEBUG` when you index `vector` or `string` a lot. They are for your machine; the judge compiles with plain `-O2`.

**Time complexity:** O(rows · cols + m). Reading the grid touches every tile once, and each command is O(1).

**Space complexity:** O(rows · cols) for the grid.

Interesting observations:

- **Check that a tile exists before you read it.** With `||`, put the edge tests first and the read last.
- **Rows with rows, columns with columns.** Square tests cannot catch a swap, so make 1 test that is not square.
- **Every language fails differently.** C++ reads garbage or crashes, Java throws, Python wraps around to the other side, JavaScript gets `undefined`.
- **The compiler catches `=` for `==`.** But only if you turn the warnings on and read them.

How we tested it:

- The brute force, with a frame of cupboards around the room, checked every small test.
- Commands come in long runs of the same letter, so a robot that is not boxed in keeps pushing against the edges, which catches the missing edge test.
- Grids of 1 row, 1 column, 2 × 1000 and 1000 × 3 catch the swapped bounds.
- A robot boxed in by cupboards on all 4 sides gives 2 · 10^5 bumps out of 2 · 10^5 commands.

Common mistakes:

- No edge test, or the edge test after the read.
- `nr` compared with `cols`, or `nc` with `rows`.
- `=` in place of `==`.
- `U` and `D` the wrong way round.
- Printing the 0-based row and column.

Related problems in this chapter: `shelf-position-lookup` (the 2 ends of an array, `l = 1` and `r = n`) and `checked-schedule-gaps` (a promise in the input that the program can check).

Interview follow-ups:

- **What if a bump makes the robot turn right instead of staying?** Keep a direction index 0 to 3 for up, right, down, left, and on a bump set it to `(d + 1) % 4`. The bump test is the same.
- **What if there are many robots that block each other?** Keep a set or a grid of occupied tiles, and add "another robot is there" to the bump test, again after the edge tests.
- **What if the room wraps around, so leaving on the right enters on the left?** Then `nc = (c + dc + cols) % cols` and `nr = (r + dr + rows) % rows`, and the edge tests go away. That is the behaviour Python's negative index gives you by accident.

**Revision card:** for a walk on a grid, the bump test is `nr < 0 || nr >= rows || nc < 0 || nc >= cols || g[nr][nc] == '#'`, in that order. Compare rows with rows and columns with columns, and test on a grid that is not square. `-Wall` catches `=` for `==`; `-fsanitize=address` and `-D_GLIBCXX_ASSERTIONS` catch a read off the grid.

**Ask "is it inside the grid?" before "is it a wall?", and let the compiler and the sanitizer check the rest.**
